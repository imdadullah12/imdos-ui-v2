import React from 'react';
import { formatDate } from 'date-fns';
import { getLocalTimeZone, parseDate, today } from '@internationalized/date';
import { Autocomplete, AutocompleteItem, Checkbox, DatePicker, DateRangePicker, Input, Radio, RadioGroup, Select, SelectItem, Textarea } from '@nextui-org/react';


const FormElement = ({ item, register, errors, setValue, layout, variant }) => {
    const commonProps = {
        ...register(item?.uid),
        label: item?.title,
        isInvalid: Boolean(errors[item?.uid]),
        errorMessage: errors[item?.uid]?.message,
        defaultValue: item?.default,
        variant: variant ?? 'flat'
    };

    switch (item?.type) {
        case 'radio':
            return (
                <RadioGroup
                    {...commonProps}
                    key={item?.uid}
                    onValueChange={(value) => item?.onChange && item?.onChange(value)}
                >
                    {item.options.map((data, index) => (
                        <Radio value={data.value} key={index}>
                            {data.label}
                        </Radio>
                    ))}
                </RadioGroup>
            );

        case 'date':
            return (
                <DatePicker
                    {...commonProps}
                    key={item?.uid}
                    showMonthAndYearPickers
                    maxValue={today(getLocalTimeZone())}
                    classNames={{
                        calendarContent: 'min-w-[250px]'
                    }}
                    defaultValue={
                        item?.default === 'today'
                            ? parseDate(formatDate(new Date(), 'yyyy-MM-dd'))
                            : typeof item?.default === 'string' && item?.default
                                ? parseDate(item?.default)
                                : item?.default ?? null
                    }
                    onChange={(value) => {
                        const formattedDate = value && formatDate(
                            new Date(value?.year, value?.month - 1, value?.day),
                            'yyyy-MM-dd'
                        );
                        item?.onChange && item?.onChange(formattedDate);
                        setValue(item.uid, formattedDate, { shouldValidate: true });
                    }}
                />
            );

        case 'date-range':
            return (
                <DateRangePicker
                    {...commonProps}
                    key={item?.uid}
                    showMonthAndYearPickers
                    maxValue={today(getLocalTimeZone())}
                    classNames={{
                        calendarContent: 'min-w-[250px]'
                    }}
                    defaultValue={() => {
                        if (!item?.default) return;

                        const [start, end] = item.default === "today"
                            ? [new Date(), new Date()]
                            : item.default.split(' | ').map(date => new Date(date));

                        const formattedStart = formatDate(start, "yyyy-MM-dd");
                        const formattedEnd = formatDate(end, "yyyy-MM-dd");

                        const formattedDate = `${formattedStart} | ${formattedEnd}`;
                        setValue(item.uid, formattedDate, { shouldValidate: true });

                        return {
                            start: parseDate(formattedStart),
                            end: parseDate(formattedEnd),
                        };
                    }}
                    onChange={(value) => {
                        const startDate = formatDate(
                            new Date(
                                value.start.year,
                                value.start.month - 1,
                                value.start.day
                            ),
                            "yyyy-MM-dd"
                        );
                        const endDate = formatDate(
                            new Date(
                                value.end.year,
                                value.end.month - 1,
                                value.end.day
                            ),
                            "yyyy-MM-dd"
                        );

                        const formattedDate = `${startDate} | ${endDate}`;
                        item?.onChange && item?.onChange(formattedDate);
                        setValue(item.uid, formattedDate, {
                            shouldValidate: true,
                        });
                    }}
                />
            );

        case 'textarea':
            return (
                <Textarea
                    {...commonProps}
                    key={item?.uid}
                    placeholder={`Enter your ${item.title.toLowerCase()}`}
                    classNames={{
                        base: layout?.span,
                        input: "resize-y min-h-[70px]",
                    }}
                    onChange={(event) => {
                        const { value } = event.target;
                        setValue(item.uid, value, { shouldValidate: true });
                        item?.onChange && item?.onChange(value);
                    }}
                />
            );

        case 'checkbox':
            return (
                <Checkbox
                    {...commonProps}
                    key={item?.uid}
                    defaultSelected={item?.default}
                    classNames={{ label: 'text-sm' }}
                    onValueChange={(value) => {
                        item?.onChange && item?.onChange(value);
                        setValue(item.uid, value, { shouldValidate: true });
                    }}
                >
                    {item.title}
                </Checkbox>
            );

        case 'select':
            return (
                <Autocomplete
                    {...commonProps}
                    key={item?.uid}
                    defaultItems={item.options}
                    onSelectionChange={(value) => {
                        item?.onChange && item?.onChange(value);
                        setValue(item.uid, value, { shouldValidate: true });
                    }}
                >
                    {item?.options?.map((data) => (
                        <AutocompleteItem key={data.value} value={data.value}>
                            {data.label}
                        </AutocompleteItem>
                    ))}
                </Autocomplete>
            );

        case 'select-multiple':
            return (
                <Select
                    {...commonProps}
                    key={item?.uid}
                    selectionMode="multiple"
                    placeholder={`Select ${item.title.toLowerCase()}`}
                    selectedKeys={item?.default}
                    onSelectionChange={(value) => {
                        item?.onChange && item?.onChange(value);
                    }}
                >
                    {item?.options?.map((data) => (
                        <SelectItem key={data.value} value={data.value}>
                            {data.label}
                        </SelectItem>
                    ))}
                </Select>
            );

        default:
            return (
                <Input
                    {...commonProps}
                    key={item?.uid}
                    type={item?.type}
                    onValueChange={(value) => {
                        item?.onChange && item?.onChange(value);
                    }}
                />
            );
    }
};

const Fields = ({ params, register, errors, setValue, layout, variant }) => (
    params?.map((item) => (
        <FormElement
            key={item?.uid}
            item={item}
            register={register}
            errors={errors}
            setValue={setValue}
            layout={layout}
            variant={variant}
        />
    ))
);

export default Fields;
