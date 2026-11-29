# quer ajudar?

valeu! qualquer ajuda serve: componente novo, bug, texto melhor ou ideia.

## bug ou ideia

abre uma [issue](https://github.com/rehfofazap/ux-motion-kit/issues/new/choose) e escolhe o modelo. fala qual componente e em qual navegador.

## mandar um componente

1. copia `demos/_template` pra `demos/<id>`, com o id em inglês e com hífen (ex.: `like-button`)
2. faz o componente lá dentro, num arquivo só, sem biblioteca de fora
3. coloca ele no `demos.js` com o `summary` e os `steps` em PT e EN
4. roda:

```bash
npm test          # confere se não faltou nada
npm run prompts   # atualiza o PROMPTS.md e a lista do README
npm start         # abre a galeria em http://127.0.0.1:5173
```

antes de mandar o pull request:

- funciona abrindo o arquivo direto, sem servidor
- funciona no teclado e tem `:focus-visible`
- respeita `prefers-reduced-motion`
- os textos da tela usam `T("pt", "en")`
- código (classes, variáveis, funções) em inglês e comentários em português
- explica no PR o que é o componente, com um gif ou print

## combinado

- nada de copiar componente de outro projeto sem a licença permitir
- a pasta `skills/ui-ux-pro-max` é da Next Level Builder: melhoria nela vai pro [repositório deles](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
