# -*- coding: utf-8 -*-
# AI를 일부러 안 쓰는 직장인들 — AI 사보타주 (keynote theme)
CLIPS = {}
H = [
 dict(say="회사에서 AI를 쓰라고 했더니, 직원 열 명 중 세 명이 몰래 방해했어요.", rep={"열 명 중 세 명": "10명 중 3명"},
      img="a modern open-plan office late at night, one desk lit by a monitor showing a minimized chat window, sticky notes and a coffee mug, empty chairs around, rain on large windows with city lights, quiet secretive mood, no faces visible"),
 dict(say="Z세대는, 거의 절반이 그랬고요.",
      img="young adult office workers in their twenties seen from behind sitting at long desks with laptops in a bright modern office, warm afternoon light, casual clothes, focused atmosphere, no faces visible"),
 dict(say="그런데 임원 열 명 중 여섯 명은, AI를 안 쓰는 직원부터 내보내겠다고 해요.", rep={"열 명 중 여섯 명": "10명 중 6명"},
      img="an empty glass-walled meeting room in a corporate tower at dusk, a single cardboard box holding a desk plant, a mug and framed photo sitting on the long table, city skyline behind, tense quiet mood"),
 dict(say="AI를 거부하면 내 자리를 지킬 수 있을까요, 아니면 오히려 잃게 될까요?",
      img="an adult office worker in a coat standing at a city crossroads at dusk seen from behind, one street leading to old brick buildings, the other to glowing glass towers, cinematic wide shot, reflective mood"),
 dict(say="숫자로 확인하고, 내 자리를 지키는 현실적인 방법까지 정리해 볼게요.",
      img="an adult sitting at a tidy desk by a window in the morning writing a plan in a notebook next to a laptop, warm sunlight, plants, calm determined mood"),
]
S = [
 # 1장
 dict(id="k1s06", say="가트너는 최근 보고서에서, 직원이 회사의 AI 도입을 일부러 방해하는 이른바 AI 사보타주를, 새로운 기업 위험으로 꼽았어요.", a="gartner", ch=("1장", "AI 사보타주")),
 dict(id="k1s07", say="근거가 된 건 AI 기업 라이터의 자체 조사예요. 미국과 유럽의 직원 천이백 명에게 물었더니, 이십구 퍼센트가 회사의 AI 전략을 방해한 적이 있다고 답했어요.", a="survey",
      rep={"천이백 명": "1,200명", "이십구 퍼센트": "29%"}),
 dict(id="k1s08", say="Z세대만 보면, 사십사 퍼센트였어요.", a="genz", rep={"사십사 퍼센트": "44%"}),
 dict(id="k1s09", say="방법도 여러 가지예요. 겉으로는 찬성하면서 예전 방식대로 일하기, 회사가 허락하지 않은 AI를 몰래 쓰기, 일부러 엉터리 결과를 내서 AI가 쓸모없어 보이게 만들기까지요.", a="forms"),
 dict(id="k1s10", say="가트너는 이 때문에, 이천이십팔 년까지 기업들이 AI 투자의 절반을 회수하지 못할 거라고 내다봤어요.", a="half", rep={"이천이십팔 년": "2028년"}),
 # 2장
 dict(id="k1s11", say="왜 그럴까요? 이유는 불안이에요. 방해했다고 답한 직원 열 명 중 세 명은, AI가 내 일자리를 가져갈까 봐 그랬다고 했어요.", a="fear", ch=("2장", "왜 방해할까"),
      rep={"열 명 중 세 명": "10명 중 3명"}),
 dict(id="k1s12", say="AI를 이해할 만큼 충분한 설명을 들었다는 직원은, 이십팔 퍼센트뿐이었어요. 뭐가 바뀌는지 모르니, 더 불안한 거죠.", a="info28", rep={"이십팔 퍼센트": "28%"}),
 dict(id="k1s13", say="AI가 일을 줄여 준다더니, 오히려 늘었다는 사람도 있어요. 한 은행 콜센터 상담원은, AI 요약이 하지도 않은 대화를 적어 놔서, 다시 확인하느라 일이 두 배가 됐다고 했어요.", a="callcenter"),
 dict(id="k1s14", say="국내 한 공공기관 고객센터 직원 조사에선, 팔십팔 점 팔 퍼센트가 AI에 일자리를 뺏길까 걱정한다고 답했어요.", a="worry", rep={"팔십팔 점 팔 퍼센트": "88.8%"}),
 # 3장
 dict(id="k1s15", say="그럼 회사는 어떻게 볼까요? 같은 조사에서 임원의 육십구 퍼센트는, AI 때문에 인원을 줄이고 있다고 했어요.", a="exec69", ch=("3장", "회사의 계산"),
      rep={"육십구 퍼센트": "69%"}),
 dict(id="k1s16", say="육십 퍼센트는 AI를 못 쓰거나 안 쓰는 직원을 내보낼 계획이고, 칠십칠 퍼센트는 그런 직원을 승진 대상에서 빼겠다고 했어요.", a="exec6077",
      rep={"육십 퍼센트": "60%", "칠십칠 퍼센트": "77%"}),
 dict(id="k1s17", say="반대로 AI를 잘 쓰는 직원은 대접이 달라요. 이른바 AI 슈퍼 유저는, 지난 일 년 동안 승진과 연봉 인상을 함께 받았을 확률이 세 배쯤 높았어요.", a="super",
      rep={"일 년": "1년", "세 배": "3배"}),
 dict(id="k1s18", say="일주일에 아끼는 시간도, 잘 쓰는 사람은 아홉 시간 가까이, 못 쓰는 사람은 두 시간이었어요.", a="hours", rep={"아홉 시간": "9시간", "두 시간": "2시간"}),
 dict(id="k1s19", say="직원도 회사도 서로를 못 믿는 거예요. 임원의 오십사 퍼센트는, AI 도입이 회사를 갈라놓고 있다고 답했어요.", a="split", rep={"오십사 퍼센트": "54%"}),
 # 4장
 dict(id="k1s20", imgname="b20", say="그럼 AI를 거부하면 내 자리를 지킬 수 있을까요? 숫자만 보면, 오히려 반대예요.", a="img", ch=("4장", "거부하면\n지켜질까"),
      img="an office desk where an old mechanical typewriter sits next to a sleek modern laptop glowing with light, papers and a coffee cup, soft window light, symbolic still life, shallow depth of field"),
 dict(id="k1s21", say="방해한다고 AI가 멈추진 않아요. 도입이 조금 늦어질 뿐이고, 그사이 AI를 잘 쓰는 동료와의 격차는 벌어져요.", a="gap"),
 dict(id="k1s22", say="실제로 AI를 이유로 감원을 통보받는 사람도 나오고 있어요. 한 IT 회사 개발자는 지난달, AI 도입을 이유로 십이월까지만 일해 달라는 말을 들었어요.", a="notice",
      rep={"십이월": "12월"}),
 # 5장
 dict(id="k1s23", say="그럼 어떻게 해야 할까요? 가트너의 권고와 조사 결과에서, 세 가지를 뽑았어요.", a="three", ch=("5장", "내 자리를\n지키는 법"), rep={"세 가지": "3가지"}),
 dict(id="k1s24", say="첫째, 몰래 쓰지 말고 드러내 놓고 쓰세요. 허락받지 않은 AI에 회사 정보를 넣는 건, 방해보다 더 위험할 수 있어요.", a="t1"),
 dict(id="k1s25", say="둘째, 내 일 중 AI에 맡길 부분과 내가 판단할 부분을 나눠 보세요. 콜센터 사례처럼, AI 결과를 확인하고 고치는 사람은 여전히 필요해요.", a="t2"),
 dict(id="k1s26", say="셋째, 회사에 물어보세요. 내 역할이 어떻게 바뀌는지요. 가트너는, 직원이 자기 역할의 변화를 이해하면 AI 사용이 최대 이십사 퍼센트 늘어난다고 했어요.", a="t3",
      rep={"이십사 퍼센트": "24%"}),
 dict(id="k1s27", say="국내에서도 지난달, 금속 산업 노사가 AI를 들이기 전에 노조에 미리 알리고 협의하기로 합의했어요. 묻고 협의하는 게 새로운 기본이 되고 있는 거죠.", a="metal"),
 # 마무리
 dict(id="k1s28", say="AI를 피하는 사람보다, AI를 부리는 사람이 자리를 지켜요. 방해 대신, 묻고 배우는 쪽에 서 보세요.", a="summary"),
 dict(id="k1s29", say="AI 시대에 어떤 직업이 사라지는지 궁금하다면, 멸종하는 직업 편도 함께 보세요.", a="end"),
]
