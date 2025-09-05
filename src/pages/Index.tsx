import Features from '@/components/Features';
import ProcessSteps from '@/components/ProcessSteps';

const Index = () => {
  return (
    <div className="space-y-0 animate-fade-in">
      <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <Features />
      </div>
      <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
        <ProcessSteps />
      </div>
    </div>
  );
};

export default Index;
