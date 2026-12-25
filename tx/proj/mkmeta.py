import json,os
T=json.load(open('timeline.json'))['lines'];f=lambda i:(lambda s:f"{s//60}:{s%60:02d}")(0 if i=='tx01' else int(T[i]['t0']))
ch=[('tx01','다치게 한 사람 0명?'),('tx05','설명란의 작은 글씨'),('tx07','같은 방식으로 다시 세면'),('tx13','테슬라 vs 웨이모, 누가 더 안전할까'),('tx17','사람보다 정말 안전할까'),('tx20','기사들의 벌이는 어떻게 됐을까'),('tx23','서울 상암의 무인 택시'),('tx25','"사고 0건"에 물어볼 세 가지')]
D=f"""테슬라 로보택시가 다치게 한 사람은 0명이래요. 그런데 세는 방법을 바꾸면 이 숫자가 달라져요. 테슬라와 웨이모의 안전 자료를 같은 기준으로 놓고 비교해 봤어요.

⏱ 목차
"""+'\n'.join(f"{f(i)} {n}" for i,n in ch)+"""

📌 출처
· Tesla 로보택시 안전 보고서 (2026.01.22–10.18, 3,112,541마일)
· Electrek, 2026.12.17 (테슬라 사고를 웨이모 방식으로 재집계)
· Waymo Safety Impact Hub, 2026.12.16
· IIHS(미국 고속도로안전보험협회), 2026
· Gridwise 2026년 2분기 자료 (The Driverless Digest)
· 서울시, 2026.12 (상암 자율주행택시)

ℹ️ 알아 두세요
· 테슬라는 두 사고를 숨기지 않고 보고서 설명란에 적어 뒀어요. 부상자 숫자에 넣지 않았을 뿐이에요.
· 테슬라의 부상 사고는 2건뿐이라, 두 회사 중 어느 쪽이 더 안전한지는 아직 알 수 없어요.
· 기사 수입의 변화가 로보택시 때문인지는 이 자료로 알 수 없어요.
· 자료 화면은 이해를 돕기 위한 것으로, 실제 사고 현장이 아니에요.

🎞 사진·영상
· 테슬라 사이버캡(샌프란시스코): 9yz, CC BY 4.0, 위키미디어 공용 (잘라서 사용)
· 테슬라 사이버캡(마이애미): Phillip Pessar, CC BY 4.0 (잘라서 사용)
· 샌프란시스코 101번 고속도로: "Traffic at dusk (time lapse)", editor, CC BY 3.0 (잘라서 사용)
· 웨이모: EEJCC, CC0 / 사이버캡 실내: 위키미디어 공용, CC0
· 충돌 시험: NHTSA, 퍼블릭 도메인
· Pixabay: Rktony99, DespiertaYa, mdreisch, WizArto, Amorn_mimi, blackmarketmusic, rodneyeastman5, Ronaldbrownjr, RoyBuri, MagicTV, ginlimone
· 라이선스: https://creativecommons.org/licenses/by/4.0/ · https://creativecommons.org/licenses/by/3.0/

내레이션은 AI 음성이에요.

#로보택시 #테슬라 #웨이모 #자율주행 #팩트체크"""
json.dump(dict(title='테슬라 로보택시 부상자 0명? 세는 법을 바꿔 봤더니 | 팩트체크',description=D,tags=['로보택시','테슬라','테슬라 로보택시','사이버캡','웨이모','자율주행','자율주행택시','무인택시','상암 자율주행','팩트체크','일론 머스크','우버','미래기술','Tesla Robotaxi','Waymo'],publishAt='2026-12-29T18:00:00Z',size=os.path.getsize('out/final.mp4'),parts=-(-os.path.getsize('out/final.mp4')//9000000)),open('out/meta.json','w'),ensure_ascii=False,indent=1);print(D[:900]);print(len(D),len(D.encode()))
