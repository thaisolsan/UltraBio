# Mensagens de WhatsApp — Confirmação de pagamento e ativação da UltraBio

Modelos prontos pra copiar e colar no WhatsApp durante o fluxo de pagamento manual.
Sempre que aparecer `{{variável}}`, substitua pelo dado real do cliente antes de enviar.

Fluxo completo: cliente se cadastra → você manda a **Mensagem 1**, com os dados de
pagamento → cliente paga e envia comprovante → você manda a **Mensagem 2** confirmando
o recebimento → você clica em **"Aprovar acesso"** no `/admin` → manda a **Mensagem 3**
avisando que já pode usar. As demais mensagens (4 a 8) são pra cobrança recorrente,
atraso e reativação.

Variáveis usadas:
- `{{nome}}` — primeiro nome do cliente
- `{{plano}}` — Starter / Pro / Elite
- `{{ciclo}}` — mensal / anual
- `{{valor}}` — valor a cobrar nesse ciclo
- `{{chave_pix}}` — sua chave PIX (ou link de pagamento)
- `{{link_painel}}` — https://ultrabio.app/login (ajustar para o domínio real)
- `{{data_vencimento}}` — próxima data de vencimento

---

## 1. Recebemos seu cadastro — dados para pagamento

Enviar assim que o cliente completa o `/cadastro` (ou finaliza a demo e clica em
"Quero esse plano"), antes de qualquer aprovação.

```
Oi {{nome}}! 👋 Aqui é da equipe da UltraBio.

Recebemos seu cadastro no plano *{{plano}}* ({{ciclo}}) — falta só confirmar o
pagamento pra liberar seu acesso. 🚀

💳 Valor: *{{valor}}*
🔑 Chave PIX: {{chave_pix}}

Assim que você pagar, me manda o comprovante aqui mesmo que eu já libero seu
painel na hora!

Qualquer dúvida antes de pagar, é só chamar. 🙂
```

---

## 2. Comprovante recebido — ativando seu acesso

Enviar assim que o comprovante chegar, antes de clicar em "Aprovar acesso" no
`/admin` (pode mandar essa mensagem e aprovar em seguida, ou aprovar primeiro —
tanto faz, mas avise que está processando).

```
Recebi seu comprovante, {{nome}}! ✅

Já estou conferindo por aqui e ativando seu acesso. Em poucos minutos você
recebe a confirmação e já pode entrar no seu painel.
```

---

## 3. Acesso liberado 🎉

Enviar depois de clicar em "Aprovar acesso" no `/admin` (confirme que o status
do cliente mudou pra "Ativo" antes de mandar).

```
Prontinho, {{nome}}! Seu acesso à UltraBio já está liberado. 🎉

Entre no seu painel por aqui:
👉 {{link_painel}}

Use o e-mail e a senha que você cadastrou. Qualquer dificuldade pra entrar,
me chama que eu te ajudo.

Seja bem-vindo(a)! A partir de agora sua bio com IA já está no ar. 💜
```

---

## 4. Lembrete de renovação — plano mensal (3 dias antes do vencimento)

Enviar para assinantes com `ciclo_pagamento = mensal` cuja `proximo_vencimento_em`
está a 3 dias de distância.

```
Oi {{nome}}! Passando pra lembrar que sua assinatura *{{plano}}* da UltraBio
vence em {{data_vencimento}}.

💳 Valor: *{{valor}}*
🔑 Chave PIX: {{chave_pix}}

Assim que pagar, me manda o comprovante que eu já confirmo por aqui e sua
assinatura continua rodando sem interrupção. 🙂
```

---

## 5. Lembrete de renovação — plano anual (15 dias antes do vencimento)

```
Oi {{nome}}! Tudo bem? Seu plano anual *{{plano}}* da UltraBio vence em
{{data_vencimento}}.

Pra manter sua bio e o concierge com IA ativos sem pausa, é só renovar:

💳 Valor: *{{valor}}*
🔑 Chave PIX: {{chave_pix}}

Me manda o comprovante assim que puder que eu atualizo por aqui. Obrigada por
seguir com a gente! 💜
```

---

## 6. Vencimento no dia

Enviar no dia exato do vencimento, se o pagamento ainda não chegou.

```
Oi {{nome}}, hoje é o vencimento da sua assinatura {{plano}} ({{ciclo}}). 📅

Pra evitar que seu acesso seja pausado, me manda o comprovante assim que
possível:

💳 Valor: *{{valor}}*
🔑 Chave PIX: {{chave_pix}}
```

---

## 7. Pagamento em atraso — acesso suspenso

Enviar depois de clicar em "Desativar" no `/admin` para essa conta.

```
Oi {{nome}}. Notamos que o pagamento da sua assinatura {{plano}} ainda não
chegou, então precisamos pausar temporariamente o acesso ao seu painel e à
sua bio pública.

Assim que regularizar, reativamos na hora! 🙂

💳 Valor: *{{valor}}*
🔑 Chave PIX: {{chave_pix}}

Qualquer imprevisto, me avisa que a gente conversa — só não deixa de me
responder aqui.
```

---

## 8. Pagamento regularizado — acesso reativado

Enviar depois de clicar em "Ativar" novamente no `/admin`.

```
Recebido, {{nome}}! ✅ Pagamento confirmado e seu acesso à UltraBio já está
ativo de novo.

👉 {{link_painel}}

Obrigada pela paciência — qualquer coisa, é só chamar. 💜
```

---

## Checklist rápido pra quem está atendendo no WhatsApp

1. Cliente cadastrou → mandar **Mensagem 1** com PIX.
2. Comprovante chegou → mandar **Mensagem 2** e ir pro `/admin`.
3. No `/admin`, seção **"Aprovação pendente"** (primeiro pagamento) ou
   **"Assinantes"** (renovação): clicar em **Aprovar acesso** / **Ativar**.
4. Confirmar que o status virou "Ativo" na tabela de Assinantes.
5. Mandar **Mensagem 3** (ativação) ou **Mensagem 8** (reativação).
6. Nos dias de vencimento, usar a coluna **"Próximo vencimento"** da tabela de
   Assinantes pra saber quem cobrar (Mensagens 4, 5 e 6).
7. Se o vencimento passar sem pagamento, clicar em **Desativar** no
   `/admin` e mandar a **Mensagem 7**.
