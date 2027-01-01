---
title: Configuração do robô
---

Clique em **Robot setup** para carregar seu programa e seu robô.

![O painel Robot setup, com um programa e um robô carregados](../../../../docs/getting-started/robot-setup.png)

| Parte | Uso |
|---|---|
| **Controller** | **Load file** carrega o programa do seu robô. Arquivos Python são carregados como estão. Programas em C e C++ precisam ser compilados antes. |
| **Robot JSON** | **Load file** carrega seu robô, o arquivo `.json` feito com o [Robot Customizer](/docs/robot/customizer/) |
| **Keep files after Reset** | Mantém seu programa e seu robô carregados quando a partida é reiniciada. Vem ativado por padrão. |
| **Reload before Run** | Carrega seu programa de novo a partir de **Original controller file** a cada partida, para usar suas últimas alterações. Escreva o caminho do arquivo no computador que executa o Webots. |
| **Remote mode** | Permite que um programa executado fora do Webots controle o robô. Veja [Controlador remoto](/docs/competition/remote-controller/). **Keep on Reset** o mantém ativado quando a partida é reiniciada. |
| **Docker project path** | Pasta com um `Dockerfile`, para executar seu controlador em um contêiner com **Run Docker**. Veja o repositório [erebus-dockerfiles](https://github.com/robocup-junior/erebus-dockerfiles). É opcional. |

**Padrão** · Keep files after Reset (Sim) · Reload before Run (Não) · Remote mode → Keep on Reset (Não)

| Keep files after Reset | Reload before Run | Próxima partida |
| --- | --- | --- |
| Não | Não | Carregue os dois arquivos novamente. |
| Sim | Não | As duas cópias são reutilizadas. Alterações nos originais são ignoradas. |
| Não | Sim | O controlador é recarregado do disco. Selecione o JSON do robô novamente. |
| Sim | Sim | As duas cópias são mantidas e o controlador é atualizado a partir do disco. |

Em **Original controller file**, informe o caminho no computador que executa o Webots. Os caminhos relativos partem da pasta do projeto Erebus. Ao selecionar um arquivo pelo navegador, você envia apenas uma cópia.

O controlador só é recarregado ao iniciar uma nova partida local. Essa etapa é ignorada ao retomar a partida após uma pausa e no **Remote mode**. Se faltar um arquivo, confira o caminho em **Robot setup**. Consulte os erros do programa no console do Webots.

**Controller** · `.py` · `.exe` · `.class` · `.jar` · `.bsg` · `.m` · executável compilado sem extensão

<img src="/images/erebus/setup-walkthrough.gif" alt="Configuração do robô, recarga do controlador e busca de mundos" width="900" height="964" loading="lazy" decoding="async" />

[Configurações avançadas](/docs/match-studio/advanced-setup/) · [Mundos](/docs/match-studio/worlds/)
