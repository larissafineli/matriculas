package br.com.matriculas.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.matriculas.model.Aluno;
import br.com.matriculas.model.Curriculo;
import br.com.matriculas.model.Matricula;
import br.com.matriculas.model.OfertaDisciplina;
import br.com.matriculas.model.RegraException;
import br.com.matriculas.model.TipoOpcao;
import br.com.matriculas.repository.CurriculoRepository;
import br.com.matriculas.repository.OfertaRepository;
import br.com.matriculas.repository.UsuarioRepository;

@Service
public class MatriculaService {

    private final Usuarios usuarios;
    private final UsuarioRepository usuarioRepository;
    private final OfertaRepository ofertas;
    private final CurriculoRepository curriculos;
    private final ServicoCobranca cobranca;

    public MatriculaService(Usuarios usuarios, UsuarioRepository usuarioRepository, OfertaRepository ofertas,
            CurriculoRepository curriculos, ServicoCobranca cobranca) {
        this.usuarios = usuarios;
        this.usuarioRepository = usuarioRepository;
        this.ofertas = ofertas;
        this.curriculos = curriculos;
        this.cobranca = cobranca;
    }

    public Curriculo curriculoAtual() {
        return curriculos.findFirstByOrderBySemestreDesc()
                .orElseThrow(() -> new RegraException("Ainda não há currículo cadastrado."));
    }

    @Transactional
    public Matricula matricular(String login, String ofertaId, TipoOpcao tipo) {
        OfertaDisciplina oferta = ofertaComPeriodoAberto(ofertaId);
        Aluno aluno = usuarios.buscar(login, Aluno.class);
        Matricula matricula = aluno.matricular(oferta, tipo, curriculoAtual());
        ofertas.save(oferta);
        usuarioRepository.save(aluno);
        cobranca.notificar(aluno, aluno.ativasNo(curriculoAtual()));
        return matricula;
    }

    @Transactional
    public void cancelar(String login, String ofertaId) {
        ofertaComPeriodoAberto(ofertaId);
        Aluno aluno = usuarios.buscar(login, Aluno.class);
        Matricula matricula = aluno.ativas().stream()
                .filter(m -> m.getOferta().getId().equals(ofertaId)).findFirst()
                .orElseThrow(() -> new RegraException("Você não está nesta disciplina."));
        aluno.cancelar(matricula);
        ofertas.save(matricula.getOferta());
        usuarioRepository.save(aluno);
        cobranca.notificar(aluno, aluno.ativasNo(curriculoAtual()));
    }

    void cancelarPorTurmaCancelada(Aluno aluno, List<String> ofertaIds) {
        List<Matricula> afetadas = aluno.ativas().stream()
                .filter(m -> ofertaIds.contains(m.getOferta().getId())).toList();
        if (afetadas.isEmpty()) {
            return;
        }
        afetadas.forEach(Matricula::cancelar);
        usuarioRepository.save(aluno);
        cobranca.notificar(aluno, aluno.ativasNo(curriculoAtual()));
    }

    private OfertaDisciplina ofertaComPeriodoAberto(String ofertaId) {
        Curriculo curriculo = curriculoAtual();
        if (curriculo.getPeriodo() == null || !curriculo.getPeriodo().estaAberto()) {
            throw new RegraException("O período de matrículas está fechado.");
        }
        return curriculo.getOfertas().stream().filter(o -> o.getId().equals(ofertaId)).findFirst()
                .orElseThrow(() -> new RegraException("Essa disciplina não está no currículo atual."));
    }
}
