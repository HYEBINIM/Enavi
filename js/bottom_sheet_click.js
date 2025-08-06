const bottomSheet = document.getElementById('bottomSheet');
let isExpanded = false;

function toggleBottomSheet() {
  const categoryBar = document.querySelector('.category_bar');
  const categoryBottom = categoryBar.getBoundingClientRect().bottom;
  const viewportHeight = window.innerHeight;

  if (!isExpanded) {
    // 확장 시 높이 계산
    // 하단 탭 60 여유 10
    const expandedHeight = viewportHeight - categoryBottom - 60 - 10;
    bottomSheet.style.height = `${expandedHeight}px`;

    // 바텀시트를 카테고리 바 아래로 올림
    const translateY = viewportHeight - categoryBottom - expandedHeight - 60 - 10;
    bottomSheet.style.transform = `translateY(${translateY}px)`;
  } else {
    // 축소 시 원래 위치와 높이로 복귀
    bottomSheet.style.height = `200px`;
    bottomSheet.style.transform = `translateY(0)`;
  }

  isExpanded = !isExpanded;
}

bottomSheet.addEventListener('click', toggleBottomSheet);
