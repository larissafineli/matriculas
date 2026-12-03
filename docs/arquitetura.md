# Arquitetura

Azul: front-end. Vermelho: segurança. Lilás: camadas do back-end. Amarelo: domínio. Verde: banco. Cinza: sistema externo.

```mermaid
flowchart LR
    navegador["Navegador<br/>React"]:::front
    vite["Vite<br/>porta 5173<br/>proxy /api"]:::front

    subgraph api["Spring Boot, porta 8080"]
        seguranca["config<br/>segurança e sessão"]:::seguranca
        web["web<br/>controllers REST"]:::back
        service["service<br/>casos de uso"]:::back
        model["model<br/>regras de negócio"]:::dominio
        repository["repository<br/>Spring Data"]:::back
    end

    atlas[("MongoDB Atlas")]:::dados
    cobranca["Sistema de Cobranças<br/>simulado no log"]:::externo

    navegador --> vite --> seguranca --> web
    web --> service
    web --> repository
    service --> model
    service --> repository
    service --> cobranca
    repository --> atlas

    classDef front fill:#dbeafe,stroke:#1d4ed8,color:#111827
    classDef seguranca fill:#fee2e2,stroke:#b91c1c,color:#111827
    classDef back fill:#ede9fe,stroke:#6d28d9,color:#111827
    classDef dominio fill:#fef3c7,stroke:#b45309,color:#111827
    classDef dados fill:#dcfce7,stroke:#15803d,color:#111827
    classDef externo fill:#f3f4f6,stroke:#4b5563,color:#111827
```

- O Vite encaminha `/api` para o Spring Boot, então o navegador usa uma única origem.
- O login cria uma sessão no servidor; as requisições que alteram dados levam o token CSRF.
- Cada perfil só acessa as próprias rotas (`/api/aluno`, `/api/professor`, `/api/secretaria`).
