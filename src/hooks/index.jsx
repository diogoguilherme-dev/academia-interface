import { UserProvider } from './UserContext';
import { PlanProvider } from './PlanContext';
import { EnrollmentProvider } from './EnrollmentContext';

const AppProvider = ({ children }) => {
  return (
    <UserProvider>
      <PlanProvider>
        <EnrollmentProvider>{children}</EnrollmentProvider>
      </PlanProvider>
    </UserProvider>
  );
};

export default AppProvider;
