import { useState } from 'react'
import './App.css'
import 'bootstrap-icons/font/bootstrap-icons.css';


export function DynamicForm({formId}) {
    const [inputFields, setInputFields] = useState([{value1: '', value2: '', value3: ''}]);

    // Handle input change
    const handleInputChange = (index, valueKey, event) => {
        const { value } = event.target;

        setInputFields((prevFields) =>
            prevFields.map((field, i) =>
                i === index ? { ...field, [valueKey]: value } : field
            )
        );
      };

    // Add new field
    const handleAddFields = () => {
        setInputFields([...inputFields, { value1: '', value2: '', value3: '' }]);
    };

    // Remove field
    const handleRemoveFields = index => {
        const values = [...inputFields];
        values.splice(index, 1);
        setInputFields(values);
    };

    // Handle form submission
    const handleSubmit = e => {
        e.preventDefault();
        console.log('Form Values:', inputFields);
    };

    return (
        <form onSubmit={handleSubmit} id={formId}>
            {inputFields.map((inputField, index) => (
                <div className='row'>
                    <div className='col mb-3'>
                        <label htmlFor='expenseName' className='form-label'>Name</label>
                        <input type='text' onChange={(event) => handleInputChange(index, 'value1', event)} className='form-control' id='expenseName' aria-describedby='expenseNameHelp'></input>
                        <div id='expenseNameHelp' className='form-text'>Add a name to this expense</div>
                    </div>
                    <div className='col mb-3'>
                        <label htmlFor='expenseType' className='form-label'>Type</label>
                        <input type='text' onChange={(event) => handleInputChange(index, 'value2', event)} className='form-control' id='expenseType' aria-describedby='expenseTypeHelp'></input>
                        <div id='expenseTypeHelp' className='form-text'>Select Expense Type (i.e. Gas, Incidentals, Bills, etc.)</div>
                    </div>
                    <div className='col mb-3'>
                        <label htmlFor='expenseAmount' className='form-label'>Amount</label>
                        <input type='text' onChange={(event) => handleInputChange(index, 'value3', event)}  className='form-control' id='expenseAmount' aria-describedby='expenseAmountHelp'></input>
                        <div id='expenseAmountHelp' className='form-text'>Input total amount spent on expense (i.e. 3.50)</div>
                    </div>
                    <div className='col mb-3 align-content-center col-auto'>
                        {
                            index === inputFields.length - 1 && 
                            <button type='button mb-3' className='btn btn-sm btn-outline-secondary col-auto h-auto' onClick={handleAddFields}>
                                <i className='bi bi-plus-circle'></i>
                            </button>
                        }
                        {
                            index === inputFields.length - 1 && index !== 0 && 
                            <button type='button mb-3' className='btn btn-sm btn-outline-danger col-auto h-auto' onClick={handleRemoveFields}>
                                <i className='bi bi-x-circle'></i>
                            </button>
                        }

                     </div>
                </div>
            ))}
        </form>
    );
};