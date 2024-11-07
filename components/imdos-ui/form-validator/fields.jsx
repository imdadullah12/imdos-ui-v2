import React from 'react';
import { formatDate } from 'date-fns';
import { getLocalTimeZone, parseDate, today } from '@internationalized/date';
import {
  Autocomplete,
  AutocompleteItem,
  Checkbox,
  DatePicker,
  DateRangePicker,
  Input,
  Select,
  SelectItem,
  Textarea,
} from '@nextui-org/react';
import FileUpload from '../file-upload';
import RadioGroup from '../radio-group';

const FormElement = ({
  item,
  register,
  errors,
  setValue,
  layout,
  variant,
  getValues,
}) => {
  const commonProps = {
    name: item?.uid,
    label: item?.title,
    isInvalid: Boolean(errors[item?.uid]),
    errorMessage: errors[item?.uid]?.message,
    variant: variant ?? 'flat',
  };

  switch (item?.type) {
    // validation: z.string({required_error: 'This field is required'})
    case 'radio':
      return (
        <RadioGroup
          {...commonProps}
          key={item?.uid}
          setValue={setValue}
          defaultValue={item?.default}
          options={item?.options}
          onChange={(value) => {
            setValue(item?.uid, value, { shouldValidate: true });
            item?.onChange && item?.onChange(value, setValue);
          }}
        />
      );

    case 'date':
      // validation: z.any().refine((val) => val?.length != 0, 'This field is required')
      return (
        <DatePicker
          {...commonProps}
          {...register(item?.uid)}
          key={item?.uid}
          showMonthAndYearPickers
          maxValue={today(getLocalTimeZone())}
          classNames={{
            calendarContent: 'min-w-[250px]',
          }}
          defaultValue={
            item?.default === 'today'
              ? parseDate(formatDate(new Date(), 'yyyy-MM-dd'))
              : typeof item?.default === 'string' && item?.default
              ? parseDate(item?.default)
              : item?.default ?? null
          }
          onChange={(value) => {
            if (!value)
              return setValue(item.uid, '', {
                shouldValidate: true,
              });
            const formattedDate =
              value &&
              formatDate(
                new Date(value?.year, value?.month - 1, value?.day),
                'yyyy-MM-dd'
              );
            item?.onChange && item?.onChange(formattedDate, setValue);
            setValue(item.uid, formattedDate, { shouldValidate: true });
          }}
        />
      );

    case 'date-range':
      // validation: z.any().refine((val) => val?.length != 0, 'This field is required')
      return (
        <DateRangePicker
          {...commonProps}
          {...register(item?.uid)}
          key={item?.uid}
          showMonthAndYearPickers
          maxValue={today(getLocalTimeZone())}
          classNames={{
            calendarContent: 'min-w-[250px]',
          }}
          defaultValue={() => {
            if (!item?.default) return;
            const [start, end] =
              item.default === 'today'
                ? [new Date(), new Date()]
                : item.default.split(' | ').map((date) => new Date(date));

            const formattedStart = formatDate(start, 'yyyy-MM-dd');
            const formattedEnd = formatDate(end, 'yyyy-MM-dd');

            const formattedDate = `${formattedStart} | ${formattedEnd}`;
            setValue(item.uid, formattedDate, { shouldValidate: true });

            return {
              start: parseDate(formattedStart),
              end: parseDate(formattedEnd),
            };
          }}
          onChange={(value) => {
            if (!value)
              return setValue(item.uid, '', {
                shouldValidate: true,
              });

            const startDate = formatDate(
              new Date(
                value.start.year,
                value.start.month - 1,
                value.start.day
              ),
              'yyyy-MM-dd'
            );
            const endDate = formatDate(
              new Date(value.end.year, value.end.month - 1, value.end.day),
              'yyyy-MM-dd'
            );

            const formattedDate = `${startDate} | ${endDate}`;
            item?.onChange && item?.onChange(formattedDate, setValue);
            setValue(item.uid, formattedDate, {
              shouldValidate: true,
            });
          }}
        />
      );

    case 'textarea':
      // validation: z.any().refine((val) => val?.length != 0, 'This field is required')
      return (
        <Textarea
          {...commonProps}
          {...register(item?.uid)}
          key={item?.uid}
          defaultValue={item?.default}
          value={getValues(item?.uid)}
          placeholder={`Enter your ${item.title.toLowerCase()}`}
          classNames={{
            base: layout?.span,
            input: 'resize-y min-h-[70px]',
          }}
          onChange={(event) => {
            const { value } = event.target;
            setValue(item.uid, value, { shouldValidate: true });
            item?.onChange && item?.onChange(value, setValue);
          }}
        />
      );

    case 'checkbox':
      // validation: z.any().refine((val) => val, 'This field is required')
      return (
        <Checkbox
          {...commonProps}
          {...register(item?.uid)}
          key={item?.uid}
          defaultSelected={item?.default}
          classNames={{ label: 'text-sm' }}
          onValueChange={(value) => {
            item?.onChange && item?.onChange(value, setValue);
            setValue(item.uid, value ? 'yes' : false, { shouldValidate: true });
          }}
        >
          {item.title}
        </Checkbox>
      );

    case 'auto-complete':
      // validation: z.any().refine((val) => val?.length != 0, 'This field is required')
      return (
        <Autocomplete
          {...commonProps}
          key={item?.uid}
          defaultSelectedKey={item?.default}
          selectedKey={getValues(item?.uid)}
          disabledKeys={['select']}
          onSelectionChange={(value) => {
            item?.onChange && item?.onChange(value, setValue);
            setValue(item.uid, value, { shouldValidate: true });
          }}
        >
          <AutocompleteItem key={'select'} value={null} isReadOnly>
            {item?.options?.length == 0
              ? 'No Options Available'
              : 'Select Option'}
          </AutocompleteItem>
          {item?.options?.map((data) => (
            <AutocompleteItem key={data.value} value={data.value}>
              {data.label}
            </AutocompleteItem>
          ))}
        </Autocomplete>
      );

    case 'file':
      // validation: z.any().refine((val) => val, 'This field is required')
      return (
        <FileUpload
          {...commonProps}
          key={item?.uid}
          setValue={setValue}
          defaultValue={item?.default ?? getValues(item?.uid)}
          onChange={(e) => {
            item?.onChange && item?.onChange(e.target.files[0], setValue);
            setValue(item.uid, e.target.files[0], { shouldValidate: true });
          }}
        />
      );

    case 'select':
      // validation: z.any().refine((val) => val?.length != 0, 'This field is required'),
      return (
        <Select
          {...commonProps}
          {...register(item?.uid)}
          key={item?.uid}
          selectedKeys={[getValues(item?.uid)]}
          defaultSelectedKeys={[item?.default]}
          disabledKeys={['select']}
          onSelectionChange={(value) => {
            item?.onChange && item?.onChange(value?.currentKey, setValue);
          }}
        >
          <SelectItem key={'select'} value={null} isReadOnly>
            {item?.options?.length == 0
              ? 'No Options Available'
              : 'Select Option'}
          </SelectItem>
          {item?.options?.map((data) => (
            <SelectItem key={data.value} value={data.value}>
              {data.label}
            </SelectItem>
          ))}
        </Select>
      );

    case 'select-multiple':
      // validation: z.any().refine((val) => val?.length != 0, 'This field is required'),
      return (
        <Select
          {...commonProps}
          {...register(item?.uid)}
          key={item?.uid}
          selectionMode='multiple'
          placeholder={`Select ${item.title.toLowerCase()}`}
          disabledKeys={['select']}
          defaultSelectedKeys={item?.default && item?.default?.split(',')}
          onSelectionChange={(value) => {
            item?.onChange && item?.onChange(value.currentKey, setValue);
          }}
        >
          <SelectItem key={'select'} value={null} isReadOnly>
            {item?.options?.length == 0
              ? 'No Options Available'
              : 'Select Option'}
          </SelectItem>
          {item?.options?.map((data) => (
            <SelectItem key={data.value} value={data.value}>
              {data.label}
            </SelectItem>
          ))}
        </Select>
      );

    case 'hidden':
      return (
        <input
          {...commonProps}
          {...register(item?.uid)}
          key={item?.uid}
          defaultValue={item?.default}
          value={getValues(item?.uid)}
          type={item?.type}
          onValueChange={(value) => {
            item?.onChange && item?.onChange(value, setValue);
          }}
        />
      );

    default:
      // validation: z.string().refine((val) => val?.length != 0, 'This field is required')
      return (
        <Input
          {...commonProps}
          {...register(item?.uid)}
          key={item?.uid}
          type={item?.type}
          defaultValue={item?.default}
          value={getValues(item?.uid)}
          onValueChange={(value) => {
            item?.onChange && item?.onChange(value, setValue);
          }}
        />
      );
  }
};

const Fields = ({
  params,
  register,
  errors,
  setValue,
  layout,
  variant,
  getValues,
}) =>
  params?.map((item) => (
    <FormElement
      key={item?.uid}
      item={item}
      register={register}
      errors={errors}
      setValue={setValue}
      layout={layout}
      variant={variant}
      getValues={getValues}
    />
  ));

export default Fields;
