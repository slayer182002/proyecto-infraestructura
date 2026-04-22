import areaRouter from "./areaRouter.js";
import departmentRouter from "./departmentRouter.js";
import employeeRouter from "./employeeRouter.js";
import managerRouter from "./managerRouter.js";

//funcion unica en esta clase para crear el ruteo de categorias
function routerApi(app){
  app.use("/areas", areaRouter);
  app.use("/departments", departmentRouter);
  app.use("/employees", employeeRouter);
  app.use("/managers", managerRouter);
}

//Hacer que lo reconozca index.js
export default routerApi;
