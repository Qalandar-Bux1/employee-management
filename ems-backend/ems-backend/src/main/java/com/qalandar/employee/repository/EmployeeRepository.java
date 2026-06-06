package com.qalandar.employee.repository;


import com.qalandar.employee.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
//    Employee findByFirstNameAndEmail(String firstname,String email);
    Optional<Employee> findByEmail(String email);
}