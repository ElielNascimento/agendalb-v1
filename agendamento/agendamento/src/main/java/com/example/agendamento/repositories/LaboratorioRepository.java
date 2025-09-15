package com.example.agendamento.repositories;

import com.example.agendamento.model.Laboratorio;
import org.springframework.data.jpa.repository.JpaRepository;

import java.net.InterfaceAddress;

public interface LaboratorioRepository extends JpaRepository<Laboratorio, Long> {
}
