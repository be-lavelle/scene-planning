import * as React from "react";
import {
    TextField,
    Typography,
    Grid,
    Accordion,
    AccordionSummary,
    Switch,
    AccordionDetails,
    FormControlLabel,
    RadioGroup,
    Radio,
    Button,
    Tooltip,
} from "@mui/material";

type KinkProps = {
    handleBlur: (name: any, field: string, value: string) => void;
    existingValues: any;
    name: string;
};

export const Kink = React.memo(({ name, handleBlur, existingValues }: KinkProps) => {
    const [checked, setChecked] = React.useState(false);
    const [expanded, setExpanded] = React.useState(false);
    const [values, setValues] = React.useState(existingValues);
    const [buttonBackgrounds, setButtonBackgrounds] = React.useState({ "not": "#ffbcbc", "curious": "#fffbd2", "interested": "#ecfde8" })

    React.useEffect(() => {
        let newBackgrounds = { "not": "#fbdbdb", "curious": "#fffbd2", "interested": "#ecfde8" }
        if (values.value === "Not Interested") {
            newBackgrounds = { "not": "#ff8b8b", "curious": "#f8f7ea", "interested": "#f5f7f4" }
        } else if (values.value === "Curious") {
            newBackgrounds = { "not": "#faf2f2", "curious": "#fbf39f", "interested": "#f5f7f4" }
        } else if (values.value === "Interested") {
            newBackgrounds = { "not": "#faf2f2", "curious": "#f8f7ea", "interested": "#c4fcb7" }
        }
        setButtonBackgrounds(newBackgrounds)
    }, [values])

    const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target;
        let newValues = { ...values, notes: value }

        setValues({ ...newValues });
    };

    return (
        <Accordion sx={{ width: "100%" }} expanded={expanded}>
            <AccordionSummary component="div">
                <Grid container sx={{ width: "100%", justifyContent: "center", alignItems: "center" }}>
                    <Grid size={8}>
                        <Typography sx={{ justifyContent: "left", alignItems: "center", display: "flex" }}>{name}</Typography>
                    </Grid>
                    <Grid size={4}>
                        <Tooltip title="Not Interested">
                            <Button onClick={() => {
                                if (values.value !== "Not Interested") {
                                    handleBlur(name, "value", `Not Interested`);
                                    let newValues = { ...values, value: "Not Interested" }
                                    setValues({ ...newValues });
                                } else {
                                    handleBlur(name, "value", ``);
                                    let newValues = { ...values, value: "" }
                                    setValues({ ...newValues });
                                }
                            }}
                                variant="contained"
                                sx={{ margin: "10px", padding: "6px", minWidth: "40px", backgroundColor: buttonBackgrounds.not }}
                            >
                                ❌
                            </Button>
                        </Tooltip>
                        <Tooltip title="Curious">

                            <Button onClick={() => {
                                if (values.value !== "Curious") {
                                    handleBlur(name, "value", `Curious`);
                                    let newValues = { ...values, value: "Curious" }
                                    setValues({ ...newValues });
                                } else {
                                    handleBlur(name, "value", ``);
                                    let newValues = { ...values, value: "" }
                                    setValues({ ...newValues });
                                }
                            }}
                                variant="contained"
                                sx={{ margin: "10px", padding: "6px", minWidth: "40px", backgroundColor: buttonBackgrounds.curious }}>
                                🤔
                            </Button>
                        </Tooltip>
                        <Tooltip title="Interested">

                            <Button onClick={() => {
                                if (values.value !== "Interested") {
                                    handleBlur(name, "value", `Interested`);
                                    let newValues = { ...values, value: "Interested" }
                                    setValues({ ...newValues });
                                } else {
                                    handleBlur(name, "value", ``);
                                    let newValues = { ...values, value: "" }
                                    setValues({ ...newValues });
                                }

                            }}
                                variant="contained"
                                sx={{ margin: "10px", padding: "6px", minWidth: "40px", backgroundColor: buttonBackgrounds.interested }}>
                                ✅
                            </Button>
                        </Tooltip>
                        <Tooltip title={expanded ? "Collapse" : "More Options"}>
                            <Button onClick={() => {
                                if (expanded) {
                                    setExpanded(false)
                                } else {
                                    setExpanded(true)
                                }
                            }}
                                variant="contained"
                                sx={{ margin: "10px", padding: "6px", minWidth: "40px", backgroundColor: "#dedede", color: "black" }}>
                                {expanded ? "Collapse" : "More"}
                            </Button>
                        </Tooltip>
                    </Grid>
                </Grid>
            </AccordionSummary>
            <AccordionDetails>
                <Grid container rowSpacing={4}>
                    <Grid size={{ xs: 2 }} sx={{ justifyContent: "center", alignItems: "center", display: "flex" }}>
                        <Grid container>
                            <Grid size={{ xs: 12 }}>  <Typography variant="h6">Giving</Typography></Grid>
                            <Grid size={{ xs: 12 }}>  <Typography variant="body1">(if applicable)</Typography></Grid>
                        </Grid>
                    </Grid>
                    <Grid size={{ xs: 10 }}>
                        <RadioGroup row name="giving" value={existingValues.giving ?? ""} onClick={(e) => { handleBlur(name, "giving", e.target.value) }}>
                            <FormControlLabel value="Hard No/Trigger" control={<Radio />} label="Hard No/Trigger" labelPlacement="top" />
                            <FormControlLabel value="Not interested" control={<Radio />} label="Not interested" labelPlacement="top" />
                            <FormControlLabel value="Curious" control={<Radio />} label="Curious" labelPlacement="top" />
                            <FormControlLabel value="Open To" control={<Radio />} label="Open To" labelPlacement="top" />
                            <FormControlLabel value="Interested" control={<Radio />} label="Interested" labelPlacement="top" />
                            <FormControlLabel value="Must Have" control={<Radio />} label="Must Have" labelPlacement="top" />
                        </RadioGroup></Grid>
                    <Grid size={{ xs: 2 }} sx={{ justifyContent: "center", alignItems: "center", display: "flex" }}>
                        <Grid container>
                            <Grid size={{ xs: 12 }}>  <Typography variant="h6">Receiving</Typography></Grid>
                            <Grid size={{ xs: 12 }}>  <Typography variant="body1">(if applicable)</Typography></Grid>
                        </Grid>
                    </Grid>
                    <Grid size={{ xs: 10 }}>

                        <RadioGroup row name="receiving" value={existingValues.receiving ?? ""} onClick={(e) => { handleBlur(name, "receiving", e.target.value) }}>
                            <FormControlLabel value="Hard No/Trigger" control={<Radio />} label="Hard No/Trigger" labelPlacement="top" />
                            <FormControlLabel value="Not interested" control={<Radio />} label="Not interested" labelPlacement="top" />
                            <FormControlLabel value="Curious" control={<Radio />} label="Curious" labelPlacement="top" />
                            <FormControlLabel value="Open To" control={<Radio />} label="Open To" labelPlacement="top" />
                            <FormControlLabel value="Interested" control={<Radio />} label="Interested" labelPlacement="top" />
                            <FormControlLabel value="Must Have" control={<Radio />} label="Must Have" labelPlacement="top" />
                        </RadioGroup></Grid>
                    <Grid size={{ xs: 12 }}>
                        <TextField name={name}
                            value={values.notes}
                            onChange={onChange}
                            onBlur={(e) => { handleBlur(name, "notes", e.target.value) }}
                            fullWidth
                            placeholder="Notes"
                            multiline
                            rows={2}></TextField>
                    </Grid>
                </Grid>

            </AccordionDetails>
        </Accordion>
    );
});
