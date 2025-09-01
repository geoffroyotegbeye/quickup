import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { register } from 'store/slices/authSlice';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';

const RegistrationForm = ({ onRegister = () => {} }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Clear any previous errors when component mounts
    setErrors({});
  }, []);

  const validatePassword = (password) => {
    const requirements = {
      length: password?.length >= 8,
      uppercase: /[A-Z]/?.test(password),
      lowercase: /[a-z]/?.test(password),
      number: /\d/?.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/?.test(password)
    };
    
    const strength = Object.values(requirements)?.filter(Boolean)?.length;
    return { requirements, strength };
  };

  const passwordValidation = validatePassword(formData?.password);

  const getPasswordStrengthColor = () => {
    if (passwordValidation?.strength <= 2) return 'bg-error';
    if (passwordValidation?.strength <= 3) return 'bg-warning';
    if (passwordValidation?.strength <= 4) return 'bg-accent';
    return 'bg-success';
  };

  const getPasswordStrengthText = () => {
    if (passwordValidation?.strength <= 2) return 'Weak';
    if (passwordValidation?.strength <= 3) return 'Fair';
    if (passwordValidation?.strength <= 4) return 'Good';
    return 'Strong';
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear specific field error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Username validation
    if (!formData.username && !formData.email) {
      newErrors.username = 'Username or email is required';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (passwordValidation.strength < 3) {
      newErrors.password = 'Password must meet minimum requirements';
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      const userData = {
        username: formData.username || formData.email.split('@')[0],
        email: formData.email,
        password: formData.password,
        full_name: formData.fullName
      };

      const resultAction = await dispatch(register(userData));

      if (register.fulfilled.match(resultAction)) {
        onRegister();
        // Redirect to dashboard after successful registration
        navigate('/dashboard', { replace: true });
      } else {
        const error = resultAction.error?.message || 'Registration failed';
        setErrors({ submit: error });
      }
    } catch (error) {
      const errorMsg = error.message || 'An error occurred during registration';
      setErrors({ submit: errorMsg });
    }
  };

  return (
    <>
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-foreground mb-2">Create your account</h1>
        <p className="text-muted-foreground">
          Join thousands of creators making amazing videos
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          id="username"
          name="username"
          type="text"
          label="Username"
          placeholder="johndoe"
          value={formData.username}
          onChange={handleInputChange}
          error={errors.username}
          required
          leftIcon={<Icon name="User" size={16} className="text-muted-foreground" />}
        />

        <Input
          label="Email Address"
          type="email"
          name="email"
          placeholder="Enter your email address"
          value={formData.email}
          onChange={handleInputChange}
          error={errors.email}
          required
        />

        <div>
          <Input
            label="Password"
            type="password"
            name="password"
            placeholder="Create a strong password"
            value={formData.password}
            onChange={handleInputChange}
            error={errors.password}
            required
          />
          
          {/* Password Strength Indicator */}
          {formData.password && (
            <div className="mt-2">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">Password strength</span>
                <span className={`text-xs font-medium ${
                  passwordValidation.strength <= 2 ? 'text-error' :
                  passwordValidation.strength <= 3 ? 'text-warning' :
                  passwordValidation.strength <= 4 ? 'text-accent' : 'text-success'
                }`}>
                  {getPasswordStrengthText()}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                  style={{ width: `${(passwordValidation.strength / 5) * 100}%` }}
                />
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
                <div className={`flex items-center space-x-1 ${
                  passwordValidation.requirements.length ? 'text-success' : 'text-muted-foreground'
                }`}>
                  <Icon name={passwordValidation.requirements.length ? "Check" : "X"} size={12} />
                  <span>8+ characters</span>
                </div>
                <div className={`flex items-center space-x-1 ${
                  passwordValidation.requirements.uppercase ? 'text-success' : 'text-muted-foreground'
                }`}>
                  <Icon name={passwordValidation.requirements.uppercase ? "Check" : "X"} size={12} />
                  <span>Uppercase letter</span>
                </div>
                <div className={`flex items-center space-x-1 ${
                  passwordValidation.requirements.lowercase ? 'text-success' : 'text-muted-foreground'
                }`}>
                  <Icon name={passwordValidation.requirements.lowercase ? "Check" : "X"} size={12} />
                  <span>Lowercase letter</span>
                </div>
                <div className={`flex items-center space-x-1 ${
                  passwordValidation.requirements.number ? 'text-success' : 'text-muted-foreground'
                }`}>
                  <Icon name={passwordValidation.requirements.number ? "Check" : "X"} size={12} />
                  <span>Number</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <Input
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={handleInputChange}
          error={errors.confirmPassword}
          required
        />

        {(errors.submit || error) && (
          <div className="mt-4 p-3 bg-error/10 border border-error/20 rounded-md">
            <div className="flex items-center space-x-2">
              <Icon name="AlertCircle" size={16} className="text-error" />
              <span className="text-sm text-error">{errors.submit || error}</span>
            </div>
          </div>
        )}

        <Button
          type="submit"
          className="w-full"
          disabled={loading}
        >
          {loading ? (
            <>
              <Icon name="Loader2" className="mr-2 h-4 w-4 animate-spin" />
              Creating account...
            </>
          ) : (
            'Create account'
          )}
        </Button>

        <div className="text-center">
          <span className="text-sm text-muted-foreground">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-primary hover:underline font-medium"
            >
              Sign in
            </button>
          </span>
        </div>
      </form>
    </>
  );
};

export default RegistrationForm;