import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../Components/AuthContext';
import FormField from '../Components/FormField';
import { validateLogin } from '../Utils/Validations';
 
const emptyForm = { userEmail: '', password: '' };
 
function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState(validateLogin(emptyForm));
  const [touched, setTouched] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState(() => ({
    reason: location.state?.reason || '',
    message: location.state?.message || '',
  }));

  useEffect(() => {
    if (!location.state?.reason && !location.state?.message) {
      return;
    }

    navigate(location.pathname, {
      replace: true,
      state: location.state?.from ? { from: location.state.from } : null,
    });
  }, [location.pathname, location.state, navigate]);
 
  const changeField = (event) => {
    const { name, value } = event.target;
    const nextForm = { ...form, [name]: value };
    setForm(nextForm);
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors(validateLogin(nextForm));
    setServerError('');
    setNotice((current) => ({ ...current, message: '' }));
  };
 
  const resetForm = () => {
    setForm(emptyForm);
    setErrors(validateLogin(emptyForm));
    setTouched({});
    setServerError('');
    setNotice((current) => ({ ...current, message: '' }));
  };
 
  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateLogin(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) {
      return;
    }
 
    setSubmitting(true);
    setNotice((current) => ({ ...current, message: '' }));
    try {
      await login(form);
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  };
 
  const invalid = Object.keys(errors).length > 0;
 
  return (
    <section className="auth-panel" aria-labelledby="login-title">
      <p className="eyebrow">Welcome back</p>
      <h1 id="login-title">Login</h1>
      {notice.reason ? <p className="status info">{notice.reason}</p> : null}
      {notice.message ? (
        <p className="status success">{notice.message}</p>
      ) : null}
      {serverError ? <p className="status error">{serverError}</p> : null}
      <form onSubmit={handleSubmit} noValidate>
        <FormField
          id="login-email"
          name="userEmail"
          label="Email address"
          type="email"
          value={form.userEmail}
          autoComplete="email"
          onChange={changeField}
          error={touched.userEmail ? errors.userEmail : ''}
        />
        <FormField
          id="login-password"
          name="password"
          label="Password"
          type="password"
          value={form.password}
          autoComplete="current-password"
          onChange={changeField}
          error={touched.password ? errors.password : ''}
        />
        <div className="button-row">
          <button className="primary-button" type="submit" disabled={invalid || submitting}>
            {submitting ? 'Logging in...' : 'Login'}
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
        Need an account? <Link to="/register">Register</Link>
      </p>
    </section>
  );
}
 
export default LoginPage;