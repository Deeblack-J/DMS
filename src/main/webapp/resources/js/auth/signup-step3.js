// signup.js에서 한 번 호출
function createSignupStep3()
{
    /* =========================================================
       1. 화면 요소
    ========================================================= */
    // 입력칸
    const memberName = $("#memberName");
    const memberMobile = $("#memberMobile");

    // 안내 메시지
    const nameMsg = $("#nameMsg");
    const mobileMsg = $("#mobileMsg");

    /* =========================================================
       2. 검사 기준과 필요한 값
    ========================================================= */
    // 한글 2~5자, 중간 공백은 허용하지 않음
    const nameRegex = /^[가-힣]{2,5}$/;

    // 010 다음에 2~9 중 한 자리와 숫자 7자리
    const mobileRegex = /^010[2-9][0-9]{7}$/;

    let invalidInput = null; // 검사 실패 후 이동할 입력칸

    /* =========================================================
       3. 이벤트
    ========================================================= */
    // 이름 수정 시 이전 안내 제거
    memberName.on("input", function(){
        showMsg(nameMsg, "", "");
    });

    // 이름 입력을 마치면 검사
    memberName.on("blur", function(){
        valName();
    });

    // 휴대폰번호 입력칸 포커스시 하이픈 제거
    memberMobile.on("focus", function(){
        memberMobile.val(memberMobile.val().replace(/-/g, ""));
    });

    // 휴대폰번호 입력중 숫자가 아닌 문자 제거
    memberMobile.on("input", function(){
		memberMobile.val(memberMobile.val().replace(/[^0-9]/g, ""));
		showMsg(mobileMsg, "", "");
    });

    // 휴대폰번호 입력을 마치면 하이픈 표시 후 검사
    memberMobile.on("blur", function(){
        const mobile = memberMobile.val();

        if(mobile.length === 11)
        {
            const formatted = mobile.slice(0, 3) + "-" + mobile.slice(3, 7) + "-" + mobile.slice(7);
            memberMobile.val(formatted);
        }
        valMobile();
    });

    /* =========================================================
       4. 함수
    ========================================================= */
    // 이름 형식 검사
    function valName()
    {
        makeTrim(memberName);

        const name = memberName.val();

        if(name === "")
        {
            showMsg(nameMsg, "error", "이름을 입력해주세요");
            return false;
        }

        if(!nameRegex.test(name))
        {
            showMsg(nameMsg, "error", "이름은 공백 없이 한글 2~5자로 입력해주세요");
            return false;
        }

        showMsg(nameMsg, "", "");
        return true;
    }

    // 휴대폰번호 형식 검사
    function valMobile()
    {
        makeTrim(memberMobile);

        // 화면에 표시된 하이픈을 제외하고 검사
        const mobile = memberMobile.val().replace(/-/g, "");

        if(mobile === "")
        {
            showMsg(mobileMsg, "error", "휴대폰번호를 입력해주세요");
            return false;
        }

        if(!mobileRegex.test(mobile))
        {
            showMsg(mobileMsg, "error", "휴대폰번호 형식이 올바르지 않습니다. 번호를 확인해주세요");
            return false;
        }

        showMsg(mobileMsg, "", "");
        return true;
    }

    // 가입할 수 있는지 검사
    function valStep3()
    {
        invalidInput = null;

        if(!valName())
        {
            invalidInput = memberName;
            return false;
        }

        if(!valMobile())
        {
            invalidInput = memberMobile;
            return false;
        }

        // 소속부서는 선택사항이므로 입력하지 않아도 통과
        return true;
    }

    // 검사에 실패한 입력칸으로 이동
    function focusInvalid()
    {
        if(invalidInput === null) return;

        if(invalidInput.is(":visible") && !invalidInput.prop("disabled"))
        {
            invalidInput.focus();
        }
    }

    // signup.js에서 사용할 함수
    return { valStep3 : valStep3, focusInvalid : focusInvalid };
}