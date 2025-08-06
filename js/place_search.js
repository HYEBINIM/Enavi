

  // ==========[Geocoding API 연동]==========
  const input = document.getElementById('searchInput');
  const resultsContainer = document.getElementById('searchResults');

  // 네이버 Geocoding API 인증 키
  const API_KEY_ID = 't14lkvxmuw';     // ← 네이버 클라우드 플랫폼에서 발급
  const API_KEY = 'niNPCTn2zud0jHMwfLpNVvDarGdmxlEGjyjqLIGM';           // ← 네이버 클라우드 플랫폼에서 발급

  // 입력 시 API 요청
  input.addEventListener('input', async (e) => {
    const query = e.target.value.trim();
    resultsContainer.innerHTML = '';

    if (query.length === 0) return;

    try {
      const response = await fetch(`https://maps.apigw.ntruss.com/map-geocode/v2/geocode?query=${encodeURIComponent(query)}`, {
        method: 'GET',
        headers: {
          'X-NCP-APIGW-API-KEY-ID': API_KEY_ID,
          'X-NCP-APIGW-API-KEY': API_KEY,
          'Accept': 'application/json'
        }
      });

      const data = await response.json();

      if (data.status === 'OK' && data.addresses.length > 0) {
        data.addresses.forEach((item) => {
          const div = document.createElement('div');
          div.className = 'result-item';
          div.innerHTML = `
          <div class="result-title">${item.roadAddress || item.jibunAddress}</div>
          <div class="result-address">${item.englishAddress}</div>
        `;
          div.addEventListener('click', () => {
            alert(`선택한 주소: ${item.roadAddress}\n좌표: ${item.x}, ${item.y}`);
            // 필요한 후속 작업 예: 좌표를 로컬스토리지에 저장하거나 페이지 이동
          });
          resultsContainer.appendChild(div);
        });
      } else {
        const noResult = document.createElement('div');
        noResult.className = 'result-item';
        noResult.textContent = '검색 결과가 없습니다.';
        resultsContainer.appendChild(noResult);
      }
    } catch (error) {
      console.error('Geocoding API 오류:', error);
      const errorItem = document.createElement('div');
      errorItem.className = 'result-item';
      errorItem.textContent = '검색 중 오류가 발생했습니다.';
      resultsContainer.appendChild(errorItem);
    }
  });