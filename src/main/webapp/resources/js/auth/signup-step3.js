// signup.js의 DOM 준비 콜백에서 한 번 호출합니다.
function createSignupStep3() {
    /*======================================================================
    // 메시지 표시 시 error/success/info 클래스를 교체합니다. 색상은 signup.css에서 관리합니다.
	1. DOM 요소 캐싱
    ======================================================================*/
    // 입력칸 및 선택창
    const ipName = $("#memberName");
    const ipMobile = $("#memberMobile");
    const memberDeptOpt = $("#memberDeptOpt");

    // 안내 메시지
    const nameMsg = $("#nameMsg");
    const mobileMsg = $("#mobileMsg");

    /*======================================================================
    2. 정규식
    ======================================================================*/
    // 한글 2~5자, 공백 불가
    const nameRegex = /^[가-힣]{2,5}$/;
    // 010 + 2~9 중 한 자리 + 숫자 7자리 = 총 11자리
	const mobileRegex = /^010[2-9]\d{7}$/;
	
	// 최근 단계 검증에서 오류가 발생한 입력칸
	let invalidInput = null;

    /*======================================================================
    3. Function
    ======================================================================*/
	function focusInvalid()
	{
		if(invalidInput !== null)
		{
			//요청중 비활성화되었거나 아직 숨겨져있으면 이동하지 않음
			if(invalidInput.is(":visible") && !invalidInput.prop("disabled"))
			{
				invalidInput.focus();
			}
		}
	}    
	
    // 이름 검사
    function valName()
    {
		const name = ipName.val();
        if(!nameRegex.test(name))
        {
			nameMsg.removeClass("error success info").addClass("error").text("이름은 공백없이 한글 2~5자로 입력해주세요");
			return false;
		}
		nameMsg.removeClass("error success info").text("");
        return true;
    }

    // 휴대폰번호 검사
    function valMobile()
    {
        const mobile = ipMobile.val().replace(/-/g, "");

	    if(mobile === "")
	    {
	        mobileMsg.removeClass("error success info").addClass("error").text("휴대폰번호를 입력해주세요");
	        return false;
	    }
	
	    if(!mobileRegex.test(mobile))
	    {
	        mobileMsg.removeClass("error success info").addClass("error").text("유효하지 않은 휴대폰번호 형식입니다. 번호를 확인해주세요");
	        return false;
	    }
	
	    mobileMsg.removeClass("error success info").text("");
	    return true;
    }

    // Step 3 전체 검사
    function valStep3()
    {
		invalidInput = null;
        if(!valName())
        {
			invalidInput = ipName;
			return false;
		}
        if(!valMobile())
        {
			invalidInput = ipMobile;
			return false;
		}
        // 소속부서는 선택사항이므로 미선택도 허용
        return true;
    }

    /*======================================================================
    4. Events
    ======================================================================*/
    // 이름 수정 시 기존 메시지 초기화
    ipName.on("input", function () {
        nameMsg.removeClass("error success info").text("");
    });

    // 이름 입력칸에서 벗어나면 검사
    ipName.on("blur", function () {
        valName();
    });

	// 수정시 하이픈을 제거하고 숫자만 표시
	ipMobile.on("focus", function(){
		ipMobile.val(ipMobile.val().replace(/-/g, ""));
	})

    // 휴대폰번호 수정 시 기존 메시지 초기화
    ipMobile.on("input", function () {
        const original = ipMobile.val();
        // 값을 바꾸기 전에 현재 커서 위치 저장
    	const cursorPosition = this.selectionStart;
    	
    	// 전체 입력값에서 숫자만 남기기
		const digits = original.replace(/[^0-9]/g, "");

	    // 값이 달라졌을 때만 다시 넣어 불필요한 커서 이동을 줄임
	    if(original !== digits)
	    {
			// 커서 앞에 있는 문자열 추출
        	const beforeCursor = original.slice(0, cursorPosition);
        	// 문자 제거 후 커서 앞에 남을 숫자 개수
        	const newCursorPosition = beforeCursor.replace(/[^0-9]/g, "").length;

	        // 정리한 값을 넣은 다음 커서 위치 복원
	        ipMobile.val(digits);
	        this.setSelectionRange(newCursorPosition, newCursorPosition);
	    }
		mobileMsg.removeClass("error success info").text("");
    });

    // 휴대폰번호 입력칸에서 벗어나면 검사
    ipMobile.on("blur", function () {
        const digits = ipMobile.val().replace(/[^0-9]/g, "");

	    if(digits.length === 11)
	    {
	        const formatted =
	            digits.slice(0, 3)
	            + "-"
	            + digits.slice(3, 7)
	            + "-"
	            + digits.slice(7);
	
	        ipMobile.val(formatted);
	    }else
	    {
	        // 자릿수가 맞지 않으면 임의로 자르지 않고 오류를 안내
	        ipMobile.val(digits);
	    }

		valMobile();
    });

    /*======================================================================
    5. 외부에 공개할 함수
    ======================================================================*/
    return {
        valStep3 : valStep3,
        focusInvalid : focusInvalid
    };

}