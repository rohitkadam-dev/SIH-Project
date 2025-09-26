import DashboardLayout from '../../layout/Dashboard';
import Validation from './components/Validation';

function ValidationQueue() {
  return (
    <DashboardLayout title="Validation Queue" role="Faculty">
      <Validation />
    </DashboardLayout>
  );
}

export default ValidationQueue;


