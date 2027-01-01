---
title: Configuração da bateria
---

Edite o arquivo a seguir no servidor e reinicie o Main Supervisor. Estes são os valores padrão da versão v27.0.0. Siga o regulamento da competição e use a mesma configuração em todos os campos.

`game/controllers/MainSupervisor/sensorEnergyConfig.txt`

```text
Motor_Drain_Per_Step = 0.02,
Motor_Max_Velocity = 6.28,
Battery_Per_Step = 0.00,
ChangeBatteryTime = 5
SwampMultiplier = 5
```

`ChangeBatteryTime` define o tempo de parada necessário em segundos.

A 6,28 rad/s, duas rodas motrizes consomem 0,02 ponto percentual de carga a cada 16 ms, ou 1,25 ponto percentual por segundo. Rodas motrizes adicionais também consomem energia. Por padrão, o consumo em repouso e o dos sensores são iguais a zero.

Nos pântanos, os motores consomem cinco vezes mais energia. Para testar a troca, descarregue um pouco a bateria e mantenha o robô parado no mesmo piso ciano por cinco segundos seguidos de simulação. Se o robô se mover ou for reposicionado, a contagem recomeça.

<img src="/images/erebus/battery-2027.gif" alt="Troca de bateria em um piso ciano" width="900" height="964" loading="lazy" decoding="async" />

[Mundos](/docs/match-studio/worlds/) · [Configurações da competição](/docs/competition/organizers/)
