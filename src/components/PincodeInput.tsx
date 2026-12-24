import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { FiSearch } from 'react-icons/fi';

interface PincodeInputProps {
  onSearch: (query: string) => void;
}

const EXAMPLES = ['110001', '90210', 'Eiffel Tower'];

const Form = styled.form`
  padding: 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
`;

const Row = styled.div`
  display: flex;
  gap: 8px;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const Input = styled.input`
  flex: 1;
  min-width: 0;
  padding: 12px 14px;
  font: inherit;
  color: inherit;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  outline: none;
  appearance: none;

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px var(--color-primary-light);
  }

  &[aria-invalid='true'] {
    border-color: var(--color-error);
  }
`;

const SearchButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px 20px;
  font: inherit;
  font-weight: 600;
  color: var(--color-on-primary);
  background: var(--color-primary);
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s;

  &:hover {
    background: var(--color-primary-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }
`;

const ErrorText = styled.p`
  margin: 8px 0 0;
  font-size: 0.875rem;
  color: var(--color-error);
`;

const Examples = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  font-size: 0.875rem;
  color: var(--color-muted);
`;

const ExampleButton = styled.button`
  padding: 4px 12px;
  font: inherit;
  color: var(--color-primary);
  background: var(--color-primary-light);
  border: none;
  border-radius: 999px;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

const PincodeInput: React.FC<PincodeInputProps> = ({ onSearch }) => {
  const [value, setValue] = useState('');
  const [showError, setShowError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const search = (text: string) => {
    const query = text.trim();
    setShowError(!query);
    if (!query) return;

    onSearch(query);
    // On phones, close the on-screen keyboard so the results are visible.
    if (window.matchMedia?.('(pointer: coarse)').matches) inputRef.current?.blur();
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    search(value);
  };

  const handleExample = (example: string) => {
    setValue(example);
    search(example);
  };

  return (
    <Form role="search" onSubmit={handleSubmit}>
      <Row>
        <Input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setShowError(false);
          }}
          placeholder="Enter a PIN code, ZIP code or address"
          aria-label="PIN code, ZIP code or address"
          aria-invalid={showError}
          aria-describedby={showError ? 'search-error' : undefined}
        />
        <SearchButton type="submit">
          <FiSearch aria-hidden /> Search
        </SearchButton>
      </Row>

      {showError && (
        <ErrorText id="search-error" role="alert">
          Please enter a PIN code, ZIP code or address.
        </ErrorText>
      )}

      <Examples>
        Try:
        {EXAMPLES.map((example) => (
          <ExampleButton key={example} type="button" onClick={() => handleExample(example)}>
            {example}
          </ExampleButton>
        ))}
      </Examples>
    </Form>
  );
};

export default PincodeInput;
