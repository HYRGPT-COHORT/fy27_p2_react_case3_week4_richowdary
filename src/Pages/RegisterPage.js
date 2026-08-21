import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FormField from '../Components/FormField';
import { registerUser } from '../services/api';
import { validateRegistration } from '../Utils/Validations';
 
const emptyForm = {
  userName: '',
  userEmail: '',
  password: '',
  mobileNumber: '',
};
 
function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState(validateRegistration(emptyForm));
  const [touched, setTouched] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
 
  const changeField = (event) => {
    const { name, value } = event.target;
    const nextForm = { ...form, [name]: value };
    setForm(nextForm);
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors(validateRegistration(nextForm));
    setServerError('');
  };
 
  const resetForm = () => {
    setForm(emptyForm);
    setErrors(validateRegistration(emptyForm));
    setTouched({});
    setServerError('');
  };
 
  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateRegistration(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) {
      return;
    }
 
    setSubmitting(true);
    try {
      await registerUser(form);
      navigate('/login', {
        replace: true,
        state: { message: 'Registration successful. Please log in.' },
      });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  };
 
  const invalid = Object.keys(errors).length > 0;
 
  return (
    <section className="auth-panel" aria-labelledby="register-title">
      <p className="eyebrow">Create your profile</p>
      <h1 id="register-title">Register</h1>
      {serverError ? <p className="status error">{serverError}</p> : null}
      <form onSubmit={handleSubmit} noValidate>
        <FormField
          id="register-name"
          name="userName"
          label="Full name"
          value={form.userName}
          autoComplete="name"
          onChange={changeField}
          error={touched.userName ? errors.userName : ''}
        />
        <FormField
          id="register-email"
          name="userEmail"
          label="Email address"
          type="email"
          value={form.userEmail}
          autoComplete="email"
          onChange={changeField}
          error={touched.userEmail ? errors.userEmail : ''}
        />
        <FormField
          id="register-password"
          name="password"
          label="Password"
          type="password"
          value={form.password}
          autoComplete="new-password"
          onChange={changeField}
          error={touched.password ? errors.password : ''}
        />
        <FormField
          id="register-mobile"
          name="mobileNumber"
          label="Mobile number"
          type="tel"
          inputMode="numeric"
          value={form.mobileNumber}
          autoComplete="tel"
          onChange={changeField}
          error={touched.mobileNumber ? errors.mobileNumber : ''}
        />
        <div className="button-row">
          <button className="primary-button" type="submit" disabled={invalid || submitting}>
            {submitting ? 'Registering...' : 'Register'}
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={resetForm}
            disabled={submitting}
          >
            Reset
          </button>
        </div>
      </form>
      <p className="auth-switch">
        Already registered? <Link to="/login">Login</Link>
      </p>
    </section>
  );
}
 
export default RegisterPage;