---
title: 로봇 설정
---

**Robot setup**을 눌러서 프로그램과 로봇을 불러와요.

![프로그램과 로봇을 불러온 Robot setup 패널](../../../../docs/getting-started/robot-setup.png)

| 부분 | 용도 |
|---|---|
| **Controller** | **Load file**로 로봇의 프로그램을 불러와요. Python 파일은 그대로 불러와요. C와 C++ 프로그램은 먼저 컴파일해야 해요. |
| **Robot JSON** | **Load file**로 로봇, 즉 [Robot Customizer](/docs/robot/customizer/)로 만든 `.json` 파일을 불러와요 |
| **Keep files after Reset** | 게임을 리셋해도 프로그램과 로봇을 불러온 상태로 유지해요. 기본으로 켜져 있어요. |
| **Reload before Run** | 경기를 실행할 때마다 **Original controller file**에서 프로그램을 다시 불러와서, 최신 변경 사항을 사용해요. Webots를 실행하는 컴퓨터에 있는 파일의 경로를 적어요. |
| **Remote mode** | Webots 밖에서 실행되는 프로그램이 로봇을 조종할 수 있게 해요. [원격 컨트롤러](/docs/competition/remote-controller/)를 참고하세요. **Keep on Reset**을 켜면 게임을 리셋해도 켜진 상태로 유지돼요. |
| **Docker project path** | `Dockerfile`이 있는 폴더로, **Run Docker**로 컨트롤러를 컨테이너에서 실행해요. [erebus-dockerfiles](https://github.com/robocup-junior/erebus-dockerfiles) 저장소를 참고하세요. 선택 사항이에요. |

**기본값** · Keep files after Reset (켜짐) · Reload before Run (꺼짐) · Remote mode → Keep on Reset (꺼짐)

| Keep files after Reset | Reload before Run | 다음 경기 |
| --- | --- | --- |
| 꺼짐 | 꺼짐 | 두 파일을 모두 다시 불러오세요. |
| 켜짐 | 꺼짐 | 두 사본을 그대로 사용해요. 원본의 변경 사항은 반영되지 않아요. |
| 꺼짐 | 켜짐 | 컨트롤러는 디스크에서 다시 불러와요. 로봇 JSON 파일은 다시 선택하세요. |
| 켜짐 | 켜짐 | 두 사본을 유지하고 컨트롤러만 디스크에서 갱신해요. |

**Original controller file**에 Webots를 실행하는 컴퓨터의 파일 경로를 입력하세요. 상대 경로의 기준은 Erebus 프로젝트 폴더예요. 브라우저에서 파일을 선택하면 사본만 업로드돼요.

로컬에서 새 경기를 시작할 때만 다시 불러와요. 일시 정지 후 재개하거나 **Remote mode**를 사용할 때는 이 단계를 건너뛰어요. 파일을 찾지 못하면 **Robot setup**에서 경로를 확인하세요. 프로그램 오류는 Webots 콘솔에서 확인할 수 있어요.

**Controller** · `.py` · `.exe` · `.class` · `.jar` · `.bsg` · `.m` · 확장자가 없는 컴파일된 실행 파일

<img src="/images/erebus/setup-walkthrough.gif" alt="로봇 설정, 컨트롤러 다시 불러오기, 월드 검색" width="900" height="964" loading="lazy" decoding="async" />

[고급 설정](/docs/match-studio/advanced-setup/) · [월드 선택](/docs/match-studio/worlds/)
