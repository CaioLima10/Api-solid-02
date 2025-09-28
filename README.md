# App

----
GymPass style App

----

## RFs (Requisitos funcionais)

- [ ] Deve ser possivel cadastrar
- [ ] Deve ser possivel autenticar
- [ ] Deve ser possivel obter o perfil de um usuário logado
- [ ] deve ser possivel obter o número de check-ins realizados pelo usuário logado
- [ ] deve ser possivel o usuário obter seu historico de check-ins
- [ ] deve ser possivel o usuário buscar academias proximas
- [ ] deve ser possivel o usuário buscar academias pelo nome
- [ ] deve ser possivel o usuário realizar o check-in em uma academia
- [ ] deve ser possivel validar o check-in de um usuário
- [ ] deve ser possivel cadastrar uma academia se for administrador

## RN (Regra de negócio)

- [ ] O usuário não deve poder cadatrar com um e-mail duplicado
- [ ] O usuário não pode fazer 2 check-in no mesmo dia
- [ ] O usuário não pode fazer check-in se não tiver (100m) de distancia da academia
- [ ] O check-in só pode ser valido até 20 minutos após ser craido
- [ ] O check-in só pode ser validado por administradores
- [ ] A academia só pode ser cadastrada por administradores

## RNFs (Requisitos não funcionais)

- [ ] A senha do usuário precisa ser criptografada
- [ ] Os dados do usuário precisa persistir em um banco de dados postgreSQL
- [ ] Todas as listas de dados precisam esta paginadas em 20 items por página
- [ ] O usuario deve ser identificado por um JWT (JSON WEB TOKEN)
