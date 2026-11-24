package com.dms.service.auth;

import com.dms.dto.auth.LoginRequestDTO;
import com.dms.dto.auth.LoginResultDTO;

/*
 *	인증 업무 처리 인터페이스
 */
public interface AuthService
{
	/*
	 * 로그인 계정 검증
	 * 입력 : 미입력 검사, 공백 정리를 마친 로그인 요청
	 * 성공 : LoginResultDTO의 account에 계정 정보 반환
	 * 실패 : LoginResultDTO의 errorCode에 오류 코드 반환
	 * 
	 * DB 오류 등 처리 중 발생한 예외는 호출 쪽으로 전달
	 */
	LoginResultDTO login(LoginRequestDTO rqDto);
}
