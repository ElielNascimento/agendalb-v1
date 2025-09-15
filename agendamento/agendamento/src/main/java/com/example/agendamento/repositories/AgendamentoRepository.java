package com.example.agendamento.repositories;

import com.example.agendamento.model.Agendamento;
import com.example.agendamento.model.Laboratorio;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface AgendamentoRepository extends JpaRepository<Agendamento, Long> {
    List<Agendamento> findByLaboratorioAndData(Laboratorio lab, LocalDate data);
}
