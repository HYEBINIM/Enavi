// 지도 초기화
window.onload = function () {
  // 현재 위치 요청
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      function (position) {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        const map = new naver.maps.Map('map', {
          center: new naver.maps.LatLng(lat, lng),
          zoom: 14
        });

        // 현재 위치 마커 표시
        new naver.maps.Marker({
          position: new naver.maps.LatLng(lat, lng),
          map: map,
          icon: {
            content: '<div style="background:#007aff;width:14px;height:14px;border-radius:50%;border:2px solid white;"></div>',
            size: new naver.maps.Size(14, 14),
            anchor: new naver.maps.Point(7, 7)
          }
        });
      },
      function (error) {
        alert("위치 정보를 가져올 수 없습니다.");
        console.error(error);
      }
    );
  } else {
    alert("이 브라우저에서는 위치 정보 기능을 지원하지 않습니다.");
  }
};

// 카테고리 버튼 클릭 시 UI 토글 처리
document.addEventListener("DOMContentLoaded", function () {
  const categoryButtons = document.querySelectorAll(".category-buttons button");

  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      categoryButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // TODO: 해당 카테고리 기반 장소 검색 기능 추가
      console.log("선택된 카테고리:", btn.textContent);
    });
  });

  // 탭 버튼 활성화
  const tabButtons = document.querySelectorAll(".tabs button");
  const tabContent = document.getElementById("tabContent");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // TODO: 탭에 따른 콘텐츠 전환
      tabContent.innerHTML = `<p>"${btn.textContent}" 탭이 선택되었습니다.</p>`;
    });
  });
});
