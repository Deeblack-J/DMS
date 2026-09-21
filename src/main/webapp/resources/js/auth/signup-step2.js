// signup.js에서 한 번 호출
function createSignupStep2()
{
    /* =========================================================
       1. 화면 요소
    ========================================================= */
    // 입력칸
    const memberId = $("#memberId");
    const memberPw = $("#memberPw");
    const recheckPw = $("#recheckPw");

    // 안내 메시지
    const idMsg = $("#idMsg");
    const pwMsg = $("#pwMsg");
    const recheckMsg = $("#recheckMsg");

    // 비밀번호 표시·숨김 버튼
    const togglePw = $("#togglePw");
    const toggleRecheckPw = $("#toggleRecheckPw");

    const togglePwImg = togglePw.find("img");
    const toggleRecheckPwImg = toggleRecheckPw.find("img");

    /* =========================================================
       2. 검사 기준과 필요한 값
    ========================================================= */
    // 영문 소문자 또는 숫자로 5~10자
    const idRegex = /^[a-z0-9]{5,10}$/;

    // 영문, 숫자, 특수문자를 각각 1개 이상 포함한 6~15자
    // 공백은 허용하지 않음
    const pwRegex = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!-\/:-@\[-`{-~])[!-~]{6,15}$/;

    let isRequesting = false; // 현재 아이디를 검사 중인지
    let isAvailable = false;  // 현재 아이디가 사용 가능한지

    let checkedMemberId = ""; // 검사 중이거나 결과를 받은 아이디
    let idCheckNumber = 0;    // 이전 검사 응답을 구분하는 번호

    let invalidInput = null; // 검사 실패 후 이동할 입력칸

    /* =========================================================
       3. 이벤트
    ========================================================= */
    // 아이디 수정 시 이전 검사 결과 초기화
    memberId.on("input", function(){
        resetIdCheck();
    });

    // 아이디 입력을 마치면 중복검사
    memberId.on("blur", function(){
        if(!valId()) return;

        const id = memberId.val();

        // 같은 아이디를 검사 중이거나 사용 가능하면 재검사하지 않음
        if(checkedMemberId === id)
        {
            if(isRequesting || isAvailable) return;
        }

        idCheckNumber++;
        const checkNumber = idCheckNumber;

        checkedMemberId = id;
        isRequesting = true;
        isAvailable = false;

        showMsg(idMsg, "info", "아이디 중복을 확인하고 있습니다");

        $.ajax({
            url : contextPath + "/auth/idCheck",
            type : "POST",
            data :
            	{
                	memberId : id
            	},
            dataType : "json",
            timeout : 15000,
            success : function(result)
            {
                // 이전 검사 결과라면 적용하지 않음
                if(checkNumber !== idCheckNumber) return;
                if(memberId.val() !== id) return;

                if(result === true)
                {
                    isAvailable = true;

                    showMsg(idMsg, "success", "사용 가능한 아이디입니다");
                }else if(result === false)
                {
                    showMsg(idMsg, "error", "이미 사용 중인 아이디입니다");
                }else
                {
                    showMsg(idMsg, "error", "검사 결과를 확인하지 못했습니다. 다시 시도해주세요");
                }
            },
            error : function()
            {
                if(checkNumber !== idCheckNumber) return;
                if(memberId.val() !== id) return;

                showMsg(idMsg, "error", "중복검사에 실패했습니다. 다시 시도해주세요");
            },
            complete : function()
            {
                // 이전 요청이 새 요청의 상태를 바꾸지 않도록 확인
                if(checkNumber !== idCheckNumber) return;

                isRequesting = false;
            }
        });
    });

    // 비밀번호 수정 시 이전 안내 제거
    memberPw.on("input", function(){
        showMsg(pwMsg, "", "");
        showMsg(recheckMsg, "", "");

        // 재확인 값이 있으면 변경한 비밀번호와 다시 비교
        if(recheckPw.val() !== "")
        {
            valRecheckPw();
        }
    });

    memberPw.on("blur", function(){
        valPw();
    });

    // 비밀번호 재확인
    recheckPw.on("input", function(){
        showMsg(recheckMsg, "", "");
    });

    recheckPw.on("blur", function(){
        valRecheckPw();
    });

    // 비밀번호 표시·숨김
    togglePw.on("click", function(){
        togglePassword(memberPw, togglePwImg);
    });

    toggleRecheckPw.on("click", function(){
        togglePassword(recheckPw, toggleRecheckPwImg);
    });

    /* =========================================================
       4. 함수
    ========================================================= */
    // 이전 아이디 검사 결과 초기화
    function resetIdCheck()
    {
        // 이전 요청을 취소하지는 않지만, 그 응답을 적용하지 않도록 함
        idCheckNumber++;

        isRequesting = false;
        isAvailable = false;
        checkedMemberId = "";

        showMsg(idMsg, "", "");
    }

    // 아이디 형식 검사
    function valId()
    {
        makeTrim(memberId);

        const id = memberId.val();

        if(id === "")
        {
            showMsg(idMsg, "error", "아이디를 입력해주세요");
            return false;
        }

        if(!idRegex.test(id))
        {
            showMsg(idMsg, "error", "아이디는 영문 소문자 또는 숫자로 5~10자를 입력해주세요");
            return false;
        }

        // 기존 중복검사 안내는 유지
        return true;
    }

    // 비밀번호 형식 검사
    function valPw()
    {
        // 비밀번호는 공백을 자동으로 제거하지 않음
        const pw = memberPw.val();

        if(pw === "")
        {
            showMsg(pwMsg, "error", "비밀번호를 입력해주세요");
            return false;
        }

        if(!pwRegex.test(pw))
        {
            showMsg(pwMsg, "error", "비밀번호는 공백 없이 영문, 숫자, 특수문자를 각각 1개 이상 포함해 6~15자로 입력해주세요");
            return false;
        }

        showMsg(pwMsg, "", "");
        return true;
    }

    // 비밀번호 재확인 검사
    function valRecheckPw()
    {
        const pw = memberPw.val();
        const confirmPw = recheckPw.val();

        if(confirmPw === "")
        {
            showMsg(recheckMsg, "error", "비밀번호를 다시 입력해주세요");
            return false;
        }

        if(pw !== confirmPw)
        {
            showMsg(recheckMsg, "error", "비밀번호가 일치하지 않습니다");
            return false;
        }

        showMsg(recheckMsg, "", "");
        return true;
    }

    // 다음 단계로 이동하거나 가입할 수 있는지 검사
    function valStep2()
    {
        invalidInput = null;

        if(!valId())
        {
            invalidInput = memberId;
            return false;
        }

        if(isRequesting)
        {
            showMsg(idMsg, "info", "아이디 중복검사 중입니다. 잠시 기다려주세요");
            invalidInput = memberId;
            return false;
        }

        if(!isAvailable || checkedMemberId !== memberId.val())
        {
            showMsg(idMsg, "error", "아이디 중복검사를 통과해야 합니다. 아이디 입력칸을 확인해주세요");
            invalidInput = memberId;
            return false;
        }

        if(!valPw())
        {
            invalidInput = memberPw;
            return false;
        }

        if(!valRecheckPw())
        {
            invalidInput = recheckPw;
            return false;
        }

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
    return { valStep2 : valStep2, focusInvalid : focusInvalid };
}