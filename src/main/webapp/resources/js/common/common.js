// 1. 문자열 입력값이 비어 있거나 공백 문자만 있으면 true
function isEmpty($target)
{
	return $target.val().trim() === "";
}

// 2. 입력값이 전달받은 정규식과 일치하면 true, 아니면 false
function isVal($target, regex)
{
	return regex.test($target.val());
}

// 3. 메시지의 상태 클래스와 표시 문구를 변경합니다.

/* $target : 메시지를 표시할 jQuery 객체 (field-msg 클래스가 있는 요소)
 * type    : "error"   → 오류, 붉은색 (#b5524f)
 *           "success" → 성공, 녹색 (#557565)
 *           "info"    → 안내, CSS의 --color-text-muted 색상
 * msg     : 화면에 표시할 메시지
 * 색상은 JS가 아닌 CSS에서 적용합니다.									*/
function showMsg($target, type, msg)
{
    $target.removeClass("error success info").addClass(type).text(msg);
}

// 4. 입력값의 양끝 공백을 제거한 뒤 입력칸에 반영 (중간 공백은 유지)
function makeTrim($target)
{
	const tmp = $target.val().trim();
	$target.val(tmp);
}

// 5. 비밀번호 표시/숨김을 전환하고 버튼 이미지를 변경
// $input : 비밀번호 입력칸의 jQuery 객체
// $img   : 표시/숨김 버튼 내부 이미지의 jQuery 객체
// contextPath : JSP에서 설정한 애플리케이션 경로
function togglePassword($input, $img)
{
    if ($input.attr("type") === "password")
    {
        $input.attr("type", "text");
        $img.attr("src", contextPath + "/resources/img/notVisible.png");
    }else
    {
        $input.attr("type", "password");
        $img.attr("src", contextPath + "/resources/img/visible.png");
    }
}

// 6. 아이디와 도메인의 양끝 공백을 제거하고 이메일 주소로 조합
function getEmail($pre, $sur)
{
	return $pre.val().trim() + "@" + $sur.val().trim(); 
}