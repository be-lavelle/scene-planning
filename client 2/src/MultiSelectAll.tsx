import React, { useState, useEffect, useRef } from "react";
import isEqual from "lodash/isEqual";
import debounce from "lodash/debounce";

import {
    Autocomplete,
    Checkbox,
    Grid,
    FormControlLabel,
    TextField
} from "@mui/material";
import { createFilterOptions } from "@mui/material/Autocomplete";

const MultiSelectAll = ({ items, selectAllLabel, onChange, value }) => {
    const [selectedOptions, setSelectedOptions] = useState(value);
    const [filteredOptions, setFilteredOptions] = useState(null);
    const multiSelectRef = useRef(null);

    useEffect(() => {
        onChange(selectedOptions);
    }, [selectedOptions]);

    const handleToggleOption = (selectedOptions) => {
        setSelectedOptions(selectedOptions);
    }
    const handleClearOptions = () => setSelectedOptions([]);
    const getOptionLabel = (option) => `${option.name}`;

    const allItemsSelected = () => {
        const allSelected =
            items.length > 0 && items.length === selectedOptions.length;
        return allSelected;
    };

    const clearSelected = (selOptions) => {
        if (selOptions.length > 0) {
            setSelectedOptions(
                selectedOptions.filter(
                    (item) =>
                        !selOptions.find((selOption) => selOption.name === item.name)
                )
            );
        } else {
            setSelectedOptions([]);
        }
    };

    const handleSelectAll = (isSelected) => {
        let selectedList = [];
        if (
            filteredOptions?.length > 0 &&
            filteredOptions.length !== items.length
        ) {
            selectedList = items.filter((item) =>
                filteredOptions.find(
                    (filteredOption) => filteredOption.name === item.name
                )
            );
        }
        if (isSelected) {
            if (selectedList.length > 0) {
                setSelectedOptions([...selectedOptions, ...selectedList]);
            } else {
                setSelectedOptions(items);
            }
        } else {
            clearSelected(selectedList);
        }
    };

    const handleToggleSelectAll = () => {
        handleSelectAll(!allItemsSelected());
    };

    const handleChange = (event, selectedOptions, reason) => {
        let result = null;
        if (reason === "clear") {
            handleClearOptions();
        } else if (reason === "selectOption" || reason === "removeOption") {
            if (selectedOptions.find((option) => option.name === "Select All")) {
                handleToggleSelectAll();
                result = items.filter((el) => el.name !== "Select All");
            } else {
                handleToggleOption(selectedOptions);
                result = selectedOptions;
            }
        }
    };

    const handleCheckboxChange = (e, option) => {
        if (option.name === "Select All") {
            handleToggleSelectAll();
        } else if (e.target.checked) {
            const result = [...selectedOptions, option];
            setSelectedOptions(result);
        } else {
            const result = selectedOptions.filter(
                (selOption) => {
                    return selOption.name !== option.name
                }
            );
            setSelectedOptions(result);
        }
    };

    const optionRenderer = (props, option) => {
        const selectAllProps =
            option.name === "Select All" // To control the state of 'Select All' checkbox
                ? { checked: allItemsSelected() }
                : {};
        
        const selected = selectedOptions.some((opt) => { return opt.name === option.name })
        
        return (
            <Grid container key={option.name}>
                <Grid size={{ xs: 12 }} sx={{ pl: 1, pr: 1 }}>
                    <FormControlLabel
                        control={
                            <Checkbox
                                key={option.name}
                                checked={selected}
                                onChange={(e) => handleCheckboxChange(e, option)}
                                {...selectAllProps}
                                sx={{ mr: 1 }}
                            />
                        }
                        label={getOptionLabel(option)}
                        key={option.name}
                    />
                </Grid>
            </Grid>
        );
    };

    const debouncedStateValue = debounce((newVal) => {
        if (newVal && !isEqual(newVal, filteredOptions)) {
            setFilteredOptions(newVal);
        }
    }, 1000);

    const updateFilteredOptions = (filtered) => {
        debouncedStateValue(filtered);
    };

    const inputRenderer = (params) => <TextField {...params} label="Add Sex Acts/Kinks" sx={{height: "100px", marginTop:2 }}/>;

    const filter = createFilterOptions();

    return (
        <Autocomplete
            ref={multiSelectRef}
            sx={{
                width: "350px",
            }}
            multiple
            size="small"
            options={items}
            value={selectedOptions}
            disableCloseOnSelect
            disableClearable
            getOptionLabel={getOptionLabel}
            isOptionEqualToValue={(option, val) => option.name === val.name}
            filterOptions={(options, params) => {
                const filtered = filter(options, params);
                updateFilteredOptions(filtered);
                return [{ name: selectAllLabel }, ...filtered];
            }}
            onChange={handleChange}
            renderOption={optionRenderer}
            renderInput={inputRenderer}
            renderValue={() => <></>}
        />
    );
};

export default MultiSelectAll;