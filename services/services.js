import AreaService from './areaServices.js';
import DepartmentService from './departmentServices.js';
import ManagerService from './managerServices.js';
import EmployeeService from './employeeServices.js';

const areaServiceInstance = new AreaService();
const departmentServiceInstance = new DepartmentService();
const managerServiceInstance = new ManagerService();
const employeeServiceInstance = new EmployeeService();

function initializeServices() {
  // Inyectar dependencias entre servicios si es necesario
  departmentServiceInstance.setAreaService(areaServiceInstance);
  departmentServiceInstance.setManagerService(managerServiceInstance);
  employeeServiceInstance.setDepartmentService(departmentServiceInstance);
}

export { areaServiceInstance, departmentServiceInstance, managerServiceInstance, employeeServiceInstance, initializeServices };
