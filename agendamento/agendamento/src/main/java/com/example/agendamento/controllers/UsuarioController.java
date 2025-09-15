package com.example.agendamento.controllers;

import com.example.agendamento.model.Usuario;
import com.example.agendamento.repositories.UsuarioRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioRepository repo;


    public UsuarioController(UsuarioRepository repo) {
        this.repo = repo;
    }


    @GetMapping
    public List<Usuario> listar() {
        return repo.findAll();
    }


    @PostMapping
    public ResponseEntity<Usuario> criar(@RequestBody Usuario u) {
        return ResponseEntity.ok(repo.save(u));
    }


    @GetMapping("/{id}")
    public ResponseEntity<Usuario> buscar(@PathVariable Long id) {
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
