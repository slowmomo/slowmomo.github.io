---
title: 'Claude 3D Builds 사용 기록'
date: 2026-12-30
category: 'AI 활용'
summary: '블로그 캐릭터 그림을 Claude 3D Builds로 입체 모형으로 만들어 봤습니다.'
---

Anthropic이 2026년 12월 21일에 [Claude 3D Builds](https://claude.com/changelog/design-3d-parts-in-claude)를 베타로 공개했습니다. 만들고 싶은 물건을 말로 설명하면 3D 모델을 만들어 주는 기능입니다. 이 블로그의 먼지 캐릭터를 입체로 만들어 보았고, 사용한 내용을 공유합니다.

## 어떤 기능인가

| 단계 | 지원 기능 |
| :---: | --- |
| 설계 | 설명, 사진, 스케치, CAD 파일로 3D 모델을 만들고 대화로 고침 |
| 시험 | 움직임을 시뮬레이션으로 보고, 어디가 휘거나 부러질지 추정 |
| 제작 | 부품 목록과 조립 순서를 받고, 3D 프린터용 파일로 내려받음 |

Pro, Max, Ultra 요금제에서 쓸 수 있습니다. 대화창에 3D Builds로 만들어 달라고 쓰면 되고, 결과는 대화 옆의 화면에 나옵니다.

완성된 모델은 파일로 내보낼 수 있습니다. 형식은 세 가지이고, 담기는 정보와 쓰임이 다릅니다.

| 파일 형식 | 포함된 정보 | 용도 |
| :---: | --- | --- |
| STL | 겉모양만. 표면을 작은 삼각형으로 나누어 저장 | 한 가지 색으로 3D 프린터 출력 |
| 3MF | 모양과 색, 출력 설정 | 여러 색으로 3D 프린터 출력 |
| STEP | 면과 모서리, 치수가 정확한 설계 모양 | 다른 설계(CAD) 프로그램에서 열어 고치기 |

3D 프린터로 뽑기만 한다면 색과 설정이 함께 담기는 3MF가 편합니다. 모든 모델을 세 형식으로 내보낼 수 있는 것은 아닙니다. 이번에 만든 먼지처럼 찰흙을 빚듯 울퉁불퉁하게 만든 모형은 STEP으로 내보낼 수 없었습니다.

## 만든 것

"자라는 중"이라는 제목의 그림 한 장을 올리고 한 문장만 입력했습니다. 먼지에서 새싹, 작은 나무로 캐릭터가 자라는 모습을 단계별로 그린 그림입니다. 원본 그림이라 여기에는 싣지 않았습니다.

<figure class="log">
<div class="log-who">입력</div>
<div class="log-text log-user">3d 캐릭터로 만들어줘</div>
<div class="log-who">함께 올린 것</div>
<div class="log-text">먼지, 새싹, 작은 나무의 세 단계가 그려진 그림 1장</div>
</figure>

결과로 세 단계의 캐릭터가 나란히 선 3D 모델이 나왔습니다. 그림의 순서와 제목도 그대로 이어졌습니다. 아래는 따로 고쳐 달라고 하지 않은 첫 결과입니다.

![먼지, 새싹이 난 먼지, 작은 나무가 자란 먼지의 3D 모델 앞모습](/images/momo-3d-front.png)

| 모형 | 높이 | 부품 수 |
| :---: | :---: | :---: |
| 먼지 | 약 72mm | 12개 |
| 새싹 | 약 93mm | 15개 |
| 작은 나무 | 약 114mm | 22개 |

크기나 재질, 만드는 방법은 처음 입력에 적지 않았습니다. 그래도 모델에는 높이와 부품, 출력용 재질까지 정해져 있었습니다.

### 그림에 없는 부분

올린 그림에는 앞모습만 있습니다. 입체로 만들려면 옆과 뒤가 있어야 하는데, 이 부분은 그림에 없습니다. 결과를 돌려 보니 뒤쪽도 앞쪽처럼 몽글몽글한 털 뭉치로 채워져 있었습니다.

![3D 모델의 뒷모습. 둥근 털 뭉치로 채워져 있다](/images/momo-3d-back.png)

<figure style="margin:18px 0 0">
<video autoplay controls muted loop playsinline preload="metadata" poster="/images/momo-3d-turn.jpg" aria-label="세 모형을 한 바퀴 돌려 앞, 옆, 뒤를 보여 주는 영상" style="display:block;width:100%;height:auto;border-radius:10px"><source src="/images/momo-3d-turn.mp4" type="video/mp4" /></video>
<figcaption style="margin-top:6px;font-size:14px">시험 화면에서 세 모형을 돌려 본 영상. 소품에 가려진 구간은 잘라 냈습니다</figcaption>
</figure>

기울어진 귀와 물결 모양 입, 늘어진 두 앞발은 그림의 특징대로 옮겨졌습니다. 색도 부품마다 따로 지정되어 있습니다.

### 책상 위에 놓아 보기

시험 화면(Try it)에서는 세 모형이 책상 위에 놓여 있습니다. 모형과 주변 물건을 끌어서 옮길 수 있습니다. 책상, 책, 작은 집 같은 배경도 함께 만들어졌습니다.

<figure style="margin:18px 0 0">
<video autoplay controls muted loop playsinline preload="metadata" poster="/images/momo-3d-desk.jpg" aria-label="책과 작은 집이 있는 책상 전체에서 먼지, 새싹, 작은 나무 모형으로 다가가는 영상" style="display:block;width:100%;height:auto;border-radius:10px"><source src="/images/momo-3d-desk.mp4" type="video/mp4" /></video>
<figcaption style="margin-top:6px;font-size:14px">책상 전체에서 세 모형 쪽으로 화면을 확대한 영상</figcaption>
</figure>

아래는 세 모형과 작은 집을 다른 자리로 옮겨 본 영상입니다. 모형 파일로 옮기는 장면만 따로 만들어서, 실제 화면보다 질감이 단순합니다.

<figure style="margin:18px 0 0">
<video autoplay controls muted loop playsinline preload="metadata" poster="/images/momo-3d-move.jpg" aria-label="먼지, 작은 나무, 새싹 모형과 작은 집을 책상 위 다른 자리로 차례로 옮기는 영상" style="display:block;width:100%;height:auto;border-radius:10px"><source src="/images/momo-3d-move.mp4" type="video/mp4" /></video>
<figcaption style="margin-top:6px;font-size:14px">세 모형을 작은 집 옆으로 옮기는 영상</figcaption>
</figure>

"쑥쑥 자라기" 버튼을 누르면 새싹이 먼저 올라오고, 이어서 작은 나무가 자랍니다.

<figure style="margin:18px 0 0">
<video autoplay controls muted loop playsinline preload="metadata" poster="/images/momo-3d-grow.jpg" aria-label="먼지 머리 위로 새싹과 작은 나무가 차례로 자라는 영상" style="display:block;width:100%;height:auto;border-radius:10px"><source src="/images/momo-3d-grow.mp4" type="video/mp4" /></video>
<figcaption style="margin-top:6px;font-size:14px">버튼을 눌렀을 때 새싹과 나무가 자라는 영상</figcaption>
</figure>

## 출력하기 전에 볼 것

이 모형은 PLA 재질로, 속을 15%만 채워 출력하도록 설정되어 있습니다. 이 설정으로 계산한 무게는 세 개를 합쳐 약 166g입니다. 실제로 출력해 보지는 않았으므로 추정값입니다.

몸통이 둥글어서 바닥에 닿는 면이 좁고, 아래쪽에는 출력 중에 모양을 받쳐 줄 지지대(support)가 필요합니다. 색이 여러 가지라 여러 색을 쓸 수 있는 프린터가 아니면 칠을 하거나 나누어 출력하는 방법을 찾아야 합니다.

## 알아 둘 한계

[도움말](https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds)에서 확인한 내용입니다.

- 강도 시험은 추정입니다. 통과해도 부러지지 않는다는 보장은 아니며, 이음새나 갑작스러운 충격은 다루지 않습니다.
- 무기와 그 모형, 저작권이 있는 캐릭터는 만들어 주지 않도록 설계되어 있습니다.
- 보통 대화보다 사용량이 많이 듭니다.
- STEP 파일로 내보내면 지운 부품의 정보가 일부 남을 수 있습니다. 비공개 부품이 있던 설계는 STL이나 3MF로 공유하라고 안내합니다.

## 마무리

그림으로만 있던 먼지가 자라나는 과정을 생생하게 볼 수 있어서 좋았습니다. 다만 부드럽고 몽글몽글한 모모 캐릭터의 원본 느낌을 그대로 살리는 데는 아쉬움이 있었습니다.

그래도 사람이 평소에 쓰는 말로 간단하게 요청하면 3D 디자인이 나온다는 점에서, AI의 발전을 실감할 수 있었습니다.

## 참고 자료

- Anthropic, [Introducing Claude 3D Builds, now in beta](https://claude.com/changelog/design-3d-parts-in-claude), 2026년 12월 21일
- Claude 도움말, [Get started with Claude 3D Builds](https://support.claude.com/en/articles/19151300-get-started-with-claude-3d-builds)
