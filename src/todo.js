import React, { useState } from 'react';
import * as yup from 'yup';

// 1. The Rulebook
const schema = yup.object({
    userName: yup.string()
        .required("Name is required")
        .matches(/^[A-Za-z][A-Za-z' \-]{1,49}$/, "Must be a valid name"),
    userEmail: yup.string()
        .required("Email is required")
        .email("Must be a valid email format"),
    userPassword: yup.string()
        .required("Password is required")
        .min(8, "Must be at least 8 characters")
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "Must contain 1 upper, 1 lower, 1 number")
});

function PracticeForm() {
    const [values, setValues] = useState({ userName: '', userEmail: '', userPassword: '' });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;

        // 1. Update the values
        const updatedValues = { ...values, [name]: value };
        setValues(updatedValues);

        // 2. Let Yup check it
        try {
            schema.validateSync(updatedValues, { abortEarly: false });
            setErrors({}); // Clear errors if valid
        } catch (err) {
            // 3. Format and save Yup's errors
            const newErrors = {};
            err.inner.forEach((error) => {
                newErrors[error.path] = error.message;
            });
            setErrors(newErrors);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <form onSubmit={(e) => e.preventDefault()}>
                <div>
                    <label>Name: </label>
                    <input type="text"
                        name="userName"
                        value={values.userName}
                        onChange={handleChange}
                    />
                    {errors.userName && <p style={{ color: 'red' }}>{errors.userName}</p>}
                </div>

                <div>
                    <label>Email: </label>
                    <input type="text"
                        name="userEmail"
                        value={values.userEmail}
                        onChange={handleChange}
                    />
                    {errors.userEmail && <p style={{ color: 'red' }}>{errors.userEmail}</p>}
                </div>

                <div>
                    <label>Password: </label>
                    <input type="password"
                        name="userPassword"
                        value={values.userPassword}
                        onChange={handleChange}
                    />
                    {errors.userPassword && <p style={{ color: 'red' }}>{errors.userPassword}</p>}
                </div>

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default PracticeForm;