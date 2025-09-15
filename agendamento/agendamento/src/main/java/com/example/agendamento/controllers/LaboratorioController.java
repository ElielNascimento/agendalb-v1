package com.example.agendamento.controllers;

import com.example.agendamento.model.Laboratorio;
import com.example.agendamento.repositories.LaboratorioRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/laboratorios")
public class LaboratorioController {

    private final LaboratorioRepository repo;


    public LaboratorioController(LaboratorioRepository repo) {
        this.repo = repo;
    }


    @GetMapping
    public List<Laboratorio> listar() {
        return repo.findAll();
    }


    @PostMapping
    public ResponseEntity<Laboratorio> criar(@RequestBody Laboratorio l) {
        return ResponseEntity.ok(repo.save(l));
    }


    @GetMapping("/{id}")
    public ResponseEntity<Laboratorio> buscar(@PathVariable Long id) {
        return repo.findById(id).map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletar(@PathVariable Long id) {
        if (repo.existsById(id)) {
            repo.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

}
