import * as React from "react";
import {
    FormGroup,
    Button,
    Box,
    TextField,
    Typography,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
} from "@mui/material";

import JSZip from "jszip";
import { Kink } from "./Kink";
import { allKinks, defaultKinks, defaultQuestions } from "./utils";
import { Question } from "./Question";
import MultiSelectAll from "./MultiSelectAll";
export const ValuesContext = React.createContext(null);

export const Survey = () => {
    const defaultKinkList = defaultKinks()
    const [questions, setQuestions] = React.useState(defaultQuestions());
    const [dialogValues, setDialogValues] = React.useState([])
    const [openDialog, setOpenDialog] = React.useState(false)
    const [kinks, setKinks] = React.useState<any[] | undefined[]>(defaultKinkList);
    const [removedKinks, setRemovedKinks] = React.useState<any[] | undefined[]>([{ name: "", value: "", giving: "", receiving: "", notes: "" }]);
    const [isZipping, setIsZipping] = React.useState(false);
    const [initialValue, setInitialValue] = React.useState<any[] | undefined[]>(defaultKinkList.map((k) => { return { name: k.name } }))


    const handleSelectionChange = (result) => {
        const valuesToSave = result.map((k) => { return k.name })
        setDialogValues(valuesToSave)
        setInitialValue(result)
    };

    React.useEffect(() => {
        const now = new Date().getTime();
        const sortedKinks = kinks.sort((a, b) => {
            return a.name - b.name
        })
        localStorage.setItem("cachedData", JSON.stringify({
            questions, kinks: sortedKinks,
            expirationDate: now + 604800000,
            expirationDateRemoved: now + 86400000
        }))
    }, [questions, kinks]);

    const handleUpdateCurrentSelection = () => {
        let filteredKinks = []
        dialogValues.forEach((selection) => {
            let existingKink = kinks.filter((k) => {
                return k.name === selection
            })
            let potentialRemovedKink = removedKinks.filter((k) => {
                return k.name === selection
            })
            if (existingKink.length > 0) {
                filteredKinks.push(existingKink[0])
            } else if (potentialRemovedKink.length > 0) {
                filteredKinks.push(potentialRemovedKink[0])
            } else {
                filteredKinks.push({
                    name: selection,
                    value: "",
                    giving: "",
                    receiving: "",
                    notes: ""
                })
            }
        })
        let removed = kinks.filter(k =>
            !filteredKinks.some(f => f.name === k.name)
        );
        const sortedKinks = filteredKinks.sort((a, b) => {
            return a.name.localeCompare(b.name)
        })
        setRemovedKinks(removed)
        setKinks(sortedKinks)
    }

    const handleUpdate = React.useCallback((name, field, value) => {
        setKinks((prevKinks) =>
            prevKinks.map((kink) =>
                kink.name === name ? { ...kink, [field]: value } : kink
            ).sort((a, b) => {
                return a.name - b.name
            })
        );
    }, []);

    const clearForm = () => {
        localStorage.removeItem("cachedData");
        const q = defaultQuestions()
        setQuestions(q)
        const d = defaultKinks()
        setKinks(d)
    }

    const prettifyDocument = () => {
        let finalText = "Scene Planning Document\n"
        let finalCsv = ""
        let unansweredQuestionsText = "Questions left blank:\n"
        let unansweredQuestionsCsv = "Questions left blank:\n"
        let unansweredKinksText = "Sex Acts/Kinks left blank:\n"
        let unansweredKinksCsv = "Sex Acts/Kinks left blank:\n"

        questions.forEach((q) => {
            if (q.value) {
                finalText += `${q.question}\n\t${q.value}\n`
                finalCsv += `${q.question},${q.value}\n`
            } else {
                unansweredQuestionsText += `${q.question}\n`
                unansweredQuestionsCsv += `${q.question}\n`
            }
        })

        kinks.forEach((k) => {
            if (k.value) {
                finalText += `${k.name} - ${k.value}\n\tGiving: ${k.giving}\n\tReceiving: ${k.receiving}\n\tNotes: ${k.notes}\n`
                finalCsv += `${k.name}, ${k.value},\n,Giving,${k.giving},\n,Receiving,${k.receiving},\n,Notes,${k.notes}\n`
            } else {
                unansweredKinksText += `${k.name}, `
                unansweredKinksCsv += `,${k.name}\n`
            }
        })

        return {
            text: finalText += `\n\n${unansweredQuestionsText}\n${unansweredKinksText}`,
            csv: finalCsv += `\n\n${unansweredQuestionsCsv}\n${unansweredKinksCsv}`
        }
    }

    const handleDownload = async () => {
        setIsZipping(true);
        const zip = new JSZip();
        const documents = prettifyDocument()
        const json = JSON.stringify({ questions, kinks })
        try {
            zip.file("Scene Planning Summary.txt", documents.text);
            zip.file("Scene Planning Summary.csv", documents.csv);
            zip.file("Scene Planning Summary.json", json);

            const zipBlob = await zip.generateAsync({ type: "blob" });

            const downloadLink = document.createElement("a");
            downloadLink.href = URL.createObjectURL(zipBlob);
            downloadLink.download = "Scene Planning Summary.zip";

            document.body.appendChild(downloadLink);
            downloadLink.click();

            document.body.removeChild(downloadLink);
            URL.revokeObjectURL(downloadLink.href);
        } catch (error) {
            console.error("Error creating ZIP archive:", error);
        } finally {
            setIsZipping(false);
        }
    };

    const onBlurText = React.useCallback((name, value) => {
        setQuestions((prevQuestions) =>
            prevQuestions.map((question) =>
                question.name === name ? { ...question, value } : question
            )
        );
    }, []);

    const handleSubmit = (e: React.SyntheticEvent) => {
        e.preventDefault();
        console.log("Form", { questions, kinks });
        handleDownload()
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const handleSubmitDialog = async (event) => {
        event.preventDefault();
        handleUpdateCurrentSelection()
        handleCloseDialog();
    };



    return (
        <div>
            <Typography variant="h4" sx={{ marginTop: 2 }}>Plan a Scene Together</Typography>
            <div className="form-wrapper">
                <FormGroup>
                    
                    <Box component="form" sx={{ margin: 2 }}>
                        {/* {questions.map((q) => (
                            <Question key={q.name} name={q.name} handleBlur={onBlurText} existingValues={q} />
                        ))} */}
                        <Button
                        variant="contained"
                        onClick={() => { setOpenDialog(true) }}
                        sx={{ margin: 2 }}
                    >
                        Add Sex Act/Kink
                    </Button>
                        {kinks.map((k) => (
                            <Kink key={k.name} name={k.name} handleBlur={handleUpdate} existingValues={k} />
                        ))}
                    </Box>
                    <Button
                        variant="contained"
                        onClick={() => { clearForm() }}
                    >
                        Clear Form
                    </Button>

                    <Button
                        variant="contained"
                        onClick={handleSubmit}
                        disabled={isZipping}
                    >
                        Download Summary Zip
                    </Button>
                </FormGroup>
            </div>
            <Dialog open={openDialog} onClose={handleCloseDialog}>
                <form onSubmit={handleSubmitDialog}>
                    <DialogTitle>Sex Acts/Kinks</DialogTitle>
                    <DialogContent>
                        <Typography>Select sex acts or kinks from the list below, or add your own by typing into the search field and hitting enter</Typography>
                        <MultiSelectAll
                            items={allKinks()}
                            selectAllLabel="Select All"
                            value={initialValue}
                            onChange={handleSelectionChange}
                        />
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={handleCloseDialog}>Cancel</Button>
                        <Button type="submit">Add</Button>
                    </DialogActions>
                </form>
            </Dialog>
        </div>
    );
};
