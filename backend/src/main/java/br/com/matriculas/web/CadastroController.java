package br.com.matriculas.web;

import java.util.List;
import java.util.function.Supplier;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import br.com.matriculas.model.Aluno;
import br.com.matriculas.model.Curso;
import br.com.matriculas.model.Disciplina;
import br.com.matriculas.model.Professor;
import br.com.matriculas.model.RegraException;
import br.com.matriculas.model.Usuario;
import br.com.matriculas.repository.CursoRepository;
import br.com.matriculas.repository.DisciplinaRepository;
import br.com.matriculas.repository.OfertaRepository;
import br.com.matriculas.repository.UsuarioRepository;

@RestController
@RequestMapping("/api/secretaria")
class CadastroController {

    record DisciplinaForm(@NotBlank String nome) {
    }

    record CursoForm(@NotBlank String nome, @Positive int creditos, @NotNull List<String> disciplinaIds) {
    }

    record PessoaForm(@NotBlank String nome, @NotBlank String login, String senha) {
    }

    private final CursoRepository cursos;
    private final DisciplinaRepository disciplinas;
    private final UsuarioRepository usuarios;
    private final OfertaRepository ofertas;

    CadastroController(CursoRepository cursos, DisciplinaRepository disciplinas, UsuarioRepository usuarios,
            OfertaRepository ofertas) {
        this.cursos = cursos;
        this.disciplinas = disciplinas;
        this.usuarios = usuarios;
        this.ofertas = ofertas;
    }

    @GetMapping("/disciplinas")
    List<Respostas.Item> disciplinas() {
        return disciplinas.findAll().stream().map(Respostas.Item::de).toList();
    }

    @PostMapping("/disciplinas")
    @ResponseStatus(HttpStatus.CREATED)
    Respostas.Item criarDisciplina(@Valid @RequestBody DisciplinaForm form) {
        return salvar(new Disciplina(), form);
    }

    @PutMapping("/disciplinas/{id}")
    Respostas.Item editarDisciplina(@PathVariable String id, @Valid @RequestBody DisciplinaForm form) {
        return salvar(disciplina(id), form);
    }

    @DeleteMapping("/disciplinas/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void removerDisciplina(@PathVariable String id) {
        boolean emUso = ofertas.findAll().stream().anyMatch(o -> o.getDisciplina().getId().equals(id))
                || cursos.findAll().stream().flatMap(c -> c.getDisciplinas().stream()).anyMatch(d -> d.getId().equals(id));
        if (emUso) {
            throw new RegraException("Essa disciplina está em um curso ou currículo.");
        }
        disciplinas.delete(disciplina(id));
    }

    @GetMapping("/cursos")
    List<Respostas.CursoDto> cursos() {
        return cursos.findAll().stream().map(Respostas.CursoDto::de).toList();
    }

    @PostMapping("/cursos")
    @ResponseStatus(HttpStatus.CREATED)
    Respostas.CursoDto criarCurso(@Valid @RequestBody CursoForm form) {
        return salvar(new Curso(), form);
    }

    @PutMapping("/cursos/{id}")
    Respostas.CursoDto editarCurso(@PathVariable String id, @Valid @RequestBody CursoForm form) {
        return salvar(cursos.findById(id).orElseThrow(naoEncontrado()), form);
    }

    @DeleteMapping("/cursos/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void removerCurso(@PathVariable String id) {
        cursos.deleteById(id);
    }

    @GetMapping("/professores")
    List<Respostas.Pessoa> professores() {
        return pessoas(Professor.class);
    }

    @GetMapping("/alunos")
    List<Respostas.Pessoa> alunos() {
        return pessoas(Aluno.class);
    }

    @PostMapping("/professores")
    @ResponseStatus(HttpStatus.CREATED)
    Respostas.Pessoa criarProfessor(@Valid @RequestBody PessoaForm form) {
        return criar(new Professor(), form);
    }

    @PostMapping("/alunos")
    @ResponseStatus(HttpStatus.CREATED)
    Respostas.Pessoa criarAluno(@Valid @RequestBody PessoaForm form) {
        return criar(new Aluno(), form);
    }

    @PutMapping("/pessoas/{id}")
    Respostas.Pessoa editarPessoa(@PathVariable String id, @Valid @RequestBody PessoaForm form) {
        Usuario pessoa = usuarios.findById(id).orElseThrow(naoEncontrado());
        if (form.senha() != null && !form.senha().isBlank()) {
            pessoa.definirSenha(form.senha());
        }
        return preencher(pessoa, form);
    }

    @DeleteMapping("/pessoas/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void removerPessoa(@PathVariable String id) {
        Usuario pessoa = usuarios.findById(id).orElseThrow(naoEncontrado());
        boolean leciona = ofertas.findAll().stream().anyMatch(o -> o.getProfessor().getId().equals(id));
        boolean matriculado = pessoa instanceof Aluno aluno && !aluno.ativas().isEmpty();
        if (!(pessoa instanceof Aluno || pessoa instanceof Professor) || leciona || matriculado) {
            throw new RegraException("Essa pessoa tem vínculos e não pode ser removida.");
        }
        usuarios.delete(pessoa);
    }

    private List<Respostas.Pessoa> pessoas(Class<? extends Usuario> tipo) {
        return usuarios.findAll().stream().filter(tipo::isInstance).map(Respostas.Pessoa::de).toList();
    }

    private Respostas.Pessoa criar(Usuario pessoa, PessoaForm form) {
        pessoa.definirSenha(form.senha());
        return preencher(pessoa, form);
    }

    private Respostas.Pessoa preencher(Usuario pessoa, PessoaForm form) {
        boolean loginEmUso = usuarios.findByLogin(form.login())
                .filter(outro -> !outro.getId().equals(pessoa.getId())).isPresent();
        if (loginEmUso) {
            throw new RegraException("Esse login já está em uso.");
        }
        pessoa.setNome(form.nome());
        pessoa.setLogin(form.login());
        return Respostas.Pessoa.de(usuarios.save(pessoa));
    }

    private Disciplina disciplina(String id) {
        return disciplinas.findById(id).orElseThrow(naoEncontrado());
    }

    private Respostas.Item salvar(Disciplina disciplina, DisciplinaForm form) {
        disciplina.setNome(form.nome());
        return Respostas.Item.de(disciplinas.save(disciplina));
    }

    private Respostas.CursoDto salvar(Curso curso, CursoForm form) {
        curso.setNome(form.nome());
        curso.setCreditos(form.creditos());
        curso.setDisciplinas(form.disciplinaIds().stream().map(this::disciplina).toList());
        return Respostas.CursoDto.de(cursos.save(curso));
    }

    private static Supplier<RegraException> naoEncontrado() {
        return () -> new RegraException("Registro não encontrado.");
    }
}
