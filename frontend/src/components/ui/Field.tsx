import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

type CommonProps = {
  label: string;
  children?: ReactNode;
};

type InputProps = CommonProps & {
  textarea?: false;
  select?: false;
  inputProps?: InputHTMLAttributes<HTMLInputElement>;
};

type TextareaProps = CommonProps & {
  textarea: true;
  select?: false;
  inputProps?: TextareaHTMLAttributes<HTMLTextAreaElement>;
};

type SelectProps = CommonProps & {
  textarea?: false;
  select: true;
  inputProps?: SelectHTMLAttributes<HTMLSelectElement>;
};

type FieldProps = InputProps | TextareaProps | SelectProps;

export function Field(props: FieldProps) {
  return (
    <label>
      <span>{props.label}</span>
      {props.textarea ? (
        <textarea {...props.inputProps} />
      ) : props.select ? (
        <select {...props.inputProps}>{props.children}</select>
      ) : (
        <input {...props.inputProps} />
      )}
    </label>
  );
}
