package com.example.agendamento.services;

import com.example.agendamento.model.Agendamento;
import com.example.agendamento.model.Laboratorio;
import com.example.agendamento.repositories.AgendamentoRepository;
import com.example.agendamento.repositories.LaboratorioRepository;
import jakarta.transaction.Transactional;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AgendamentoService {


    private final AgendamentoRepository agendamentoRepository;
    private final LaboratorioRepository laboratorioRepository;


    public AgendamentoService(AgendamentoRepository agendamentoRepository, LaboratorioRepository laboratorioRepository) {
        this.agendamentoRepository = agendamentoRepository;
        this.laboratorioRepository = laboratorioRepository;
    }


    @Transactional
    public Agendamento salvar(Agendamento agendamento) {
        if (!agendamento.getHoraInicio().isBefore(agendamento.getHoraFim())) {
            throw new IllegalArgumentException("horaInicio deve ser antes de horaFim");
        }


        Laboratorio lab = laboratorioRepository.findById(agendamento.getLaboratorio().getId())
                .orElseThrow(() -> new IllegalArgumentException("Laboratório não encontrado"));


        List<Agendamento> existentes = agendamentoRepository.findByLaboratorioAndData(lab, agendamento.getData());
        for (Agendamento a : existentes) {
            boolean overlap = agendamento.getHoraInicio().isBefore(a.getHoraFim())
                    && a.getHoraInicio().isBefore(agendamento.getHoraFim());
            if (overlap) {
                throw new IllegalStateException("Conflito: já existe agendamento nesse horário");
            }
        }


        return agendamentoRepository.save(agendamento);
    }

}
