import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';
import Input from 'components/ui/Input';
import { updateProfile } from 'store/slices/authSlice';

const ProgressiveFields = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector((state) => state.auth);
  
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    experience: '',
    contentType: '',
    teamSize: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const roleOptions = [
    "Content Creator",
    "Social Media Manager", 
    "Marketing Professional",
    "Video Editor",
    "Business Owner",
    "Influencer",
    "Freelancer",
    "Student",
    "Other"
  ];

  const experienceOptions = [
    "Beginner (0-1 years)",
    "Intermediate (1-3 years)", 
    "Advanced (3-5 years)",
    "Expert (5+ years)"
  ];

  const contentTypeOptions = [
    "Social Media Posts",
    "Marketing Videos",
    "Educational Content",
    "Entertainment",
    "Product Demos",
    "Tutorials",
    "Live Streams",
    "Other"
  ];

  const teamSizeOptions = [
    "Just me",
    "2-5 people",
    "6-20 people",
    "21-50 people",
    "50+ people"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsLoading(true);

    try {
      await dispatch(updateProfile({
        profile: {
          company: formData?.company,
          role: formData?.role,
          experience: formData?.experience,
          contentType: formData?.contentType,
          teamSize: formData?.teamSize,
          completedOnboarding: true
        }
      })).unwrap();
      
      // Rediriger vers le tableau de bord après la mise à jour du profil
      navigate('/dashboard');
    } catch (error) {
      console.error('Profile update failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSkip = async () => {
    try {
      // Mark onboarding as skipped
      await dispatch(updateProfile({
        profile: {
          completedOnboarding: true,
          onboardingSkipped: true
        }
      })).unwrap();
      
      // Redirect to dashboard
      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to skip onboarding:', error);
    }
  };

  // Si l'utilisateur n'est pas connecté ou a déjà terminé l'onboarding, rediriger
  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else if (user?.profile?.completedOnboarding) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <div className="w-12 h-12 bg-success rounded-full flex items-center justify-center mb-4 mx-auto">
          <Icon name="Check" size={24} color="white" />
        </div>
        <h2 className="text-xl font-semibold text-foreground mb-2">
          Account created successfully!
        </h2>
        <p className="text-muted-foreground">
          Help us personalize your experience (optional)
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Company */}
        <Input
          label="Company (Optional)"
          type="text"
          name="company"
          placeholder="Your company or organization"
          value={formData?.company}
          onChange={handleInputChange}
        />

        {/* Role */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            What's your role?
          </label>
          <div className="grid grid-cols-2 gap-2">
            {roleOptions?.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, role }))}
                className={`p-3 text-sm border rounded-md transition-colors text-left ${
                  formData?.role === role
                    ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/50 text-foreground'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Video editing experience
          </label>
          <div className="space-y-2">
            {experienceOptions?.map((exp) => (
              <button
                key={exp}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, experience: exp }))}
                className={`w-full p-3 text-sm border rounded-md transition-colors text-left ${
                  formData?.experience === exp
                    ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/50 text-foreground'
                }`}
              >
                {exp}
              </button>
            ))}
          </div>
        </div>

        {/* Content Type */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            What type of content do you create?
          </label>
          <div className="grid grid-cols-2 gap-2">
            {contentTypeOptions?.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, contentType: type }))}
                className={`p-3 text-sm border rounded-md transition-colors text-left ${
                  formData?.contentType === type
                    ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/50 text-foreground'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Team Size */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Team size
          </label>
          <div className="space-y-2">
            {teamSizeOptions?.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, teamSize: size }))}
                className={`w-full p-3 text-sm border rounded-md transition-colors text-left ${
                  formData?.teamSize === size
                    ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/50 text-foreground'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <Button
            type="button"
            variant="ghost"
            size="lg"
            fullWidth
            onClick={handleSkip}
            disabled={isLoading}
            className="order-2 sm:order-1"
          >
            Skip for now
          </Button>
          <Button
            type="submit"
            variant="default"
            size="lg"
            fullWidth
            loading={isLoading}
            disabled={isLoading}
            iconName="ArrowRight"
            iconPosition="right"
            iconSize={16}
            className="order-1 sm:order-2"
          >
            {isLoading ? 'Saving...' : 'Complete Setup'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ProgressiveFields;