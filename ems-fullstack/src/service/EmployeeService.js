import axios from "axios";

const getApiBaseUrl = () => {
    const envUrl = import.meta.env.VITE_API_URL || import.meta.env.REACT_APP_API_URL || "http://localhost:8080/api";
    return envUrl.replace(/\/$/, "");
};

const URL = `${getApiBaseUrl()}/employees`;

export const listEmployees = () =>  axios.get(URL);

export const savedEmployee = (employee) => axios.post(URL, employee);

export const editEmployee = (employeeid) => {
    return axios.get(URL + '/' + employeeid);
}

export const updateDataEmployee = (employeeid , employee) =>{
    return axios.put(URL + '/' + employeeid,employee);
}
export const deleteEmployee = (employeeId)=> axios.delete(URL + '/' + employeeId);