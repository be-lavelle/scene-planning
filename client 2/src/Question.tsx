import * as React from "react";
import {
    TextField,
    Typography,
    Grid,
    IconButton,
    Tooltip,
} from "@mui/material";
import { v4 as uuidv4 } from 'uuid';

import InfoIcon from "@mui/icons-material/Info"

type QuestionProps = {
    handleBlur: (name: any, value: string) => void;
    existingValues: any;
    name: string;
};

export const Question = React.memo(({ name, handleBlur, existingValues }: QuestionProps) => {
    let tooltip = existingValues.moreInfo ? <Tooltip title={existingValues.moreInfo} arrow>
        <IconButton>
            <InfoIcon />
        </IconButton>
    </Tooltip> : <></>
    let questionText = <Typography>{existingValues.question}</Typography>
    let topRow = <Grid size={{ xs: 12 }} sx={{ justifyContent: "left", alignItems: "center", display: "flex" }}>{questionText} {tooltip}</Grid>
    return <Grid container sx={{ margin: 2 }} key={uuidv4()}>
        {topRow}
        <Grid size={{ xs: 12 }} sx={{ justifyContent: "left", alignItems: "center", display: "flex" }}>
            {existingValues.type === "textField" ? <BigText label={existingValues.placeholder} name={existingValues.name} value={existingValues.value} onBlur={(e) => {
                handleBlur(name, e.target.value)
            }} /> : <SmallText label={existingValues.placeholder} name={existingValues.name} value={existingValues.value} onBlur={(e) => {
                handleBlur(name, e.target.value)
            }} />}
        </Grid>
    </Grid>
});

const BigText = ({ name, label, onBlur, value }) => {
    const [values, setValues] = React.useState(value);

    const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target;
        setValues(value);
    };

    return (
        <TextField name={name}
            label={label}
            onChange={onChange}
            onBlur={onBlur}
            value={values}
            fullWidth
            multiline
            rows={4} />
    );
}

const SmallText = ({ name, label, onBlur, value }) => {
    const [values, setValues] = React.useState(value);
    const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target;
        setValues(value);
    };

    return (
        <TextField name={name}
            label={label}
            onChange={onChange}
            onBlur={onBlur}
            value={values}
        />
    );
}