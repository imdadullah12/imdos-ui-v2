import { RadioGroup as NextRadio, Radio } from '@nextui-org/react';
import React from 'react';

const RadioGroup = (props) => {
  const [selected, setSelected] = React.useState(props.defaultValue ?? null);

  React.useEffect(() => {
    props.defaultValue &&
      props.setValue(props.name, props.defaultValue, { shouldValidate: true });
  }, []);

  return (
    <NextRadio
      label={props.label}
      isInvalid={props.isInvalid}
      errorMessage={props.errorMessage}
      name={props.name}
      defaultValue={selected}
      onValueChange={(value) => {
        setSelected(value);
        props?.onChange(value);
      }}
    >
      {props?.options?.map((data, index) => (
        <Radio value={data.value} key={index}>
          {data.label}
        </Radio>
      ))}
    </NextRadio>
  );
};

export default RadioGroup;
