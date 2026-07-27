import * as React from "react";
import {
    Button,
    Box,
    TextField,
    Typography,
    List,
    ListItem,
    ListItemText,
    Paper,
    Collapse,
    ListItemButton,
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Switch,
} from "@mui/material";

import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';


export const ValuesContext = React.createContext(null);

export const Compare = () => {
    const [jsonData, setJsonData] = React.useState(null);
    const [name, setName] = React.useState("");
    const [questions, setQuestions] = React.useState({});
    const [expanded, setExpanded] = React.useState<string[]>([]);

    const handleChange = (newExpanded) => {
        let newList = []
        let shouldOpen = true
        expanded.forEach((ex) => {
            if (ex === newExpanded) {
                shouldOpen = false
            } else {
                newList.push(ex)
            }
        })
        if (shouldOpen) {
            newList.push(newExpanded)
        }
        setExpanded(newList);
    };

    const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target;
        setName(value);
    };

    const handleFileUpload = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const parsed = JSON.parse(e.target.result);
                if (parsed.questions) {
                    let newQuestions = {}
                    parsed.questions.forEach((q) => {
                        if (questions[q.question]) {
                            newQuestions[q.question] = [...questions[q.question], { name: name, value: q.value }]
                        } else {
                            newQuestions[q.question] = [{ name: name, value: q.value }]
                        }
                    })
                    console.log(newQuestions);
                    setQuestions(newQuestions)
                    setName("")
                }
                setJsonData(parsed);
            } catch (error) {
                console.error('Error parsing JSON:', error);
                alert('Invalid JSON file');
            }
        };
        reader.readAsText(file);
    };

    return (
        <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
            <Paper elevation={2} sx={{ p: 3, textAlign: 'center', mb: 3 }}>
                <TextField name="name"
                    label="name"
                    onChange={onChange}
                    value={name}
                />
                <Button
                    variant="contained"
                    component="label"
                    disabled={name === ""}
                >
                    Upload
                    <input
                        type="file"
                        accept=".json"
                        hidden
                        onChange={handleFileUpload}
                    />
                </Button>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Upload a .json file from the Scene Planning .zip file. You can upload multiple files to compare them.
                </Typography>
            </Paper>

            {jsonData && (
                <Paper elevation={2} sx={{ p: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        Questions:
                    </Typography>
                    {Object.entries(questions).map(([key, value]) => (
                        <Accordion key={key} sx={{ width: "100%" }} expanded={expanded.includes(key)} onChange={() => handleChange(key)}>
                            <AccordionSummary expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: '0.9rem' }} />}
                            >

                                <Typography sx={{ justifyContent: "left", alignItems: "center", display: "flex" }}>{key}</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                {value && value.map((person) => {
                                    const text = `${person.name} - ${person.value}`
                                    return <Typography key={person.name}>{text}</Typography>
                                })}
                            </AccordionDetails>
                        </Accordion>
                    ))}
                </Paper>
            )}
        </Box>
    )
};
