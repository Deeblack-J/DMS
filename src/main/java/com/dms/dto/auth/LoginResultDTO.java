package com.dms.dto.auth;
/*
 *	로그인 처리 결과 DTO
 *	성공 : account에 인증된 계정 저장, errorCode는 null
 *	실패 : account는 null, errorCode에 실패 사유 저장
 *	Service -> Controller 전달용
 */
public class LoginResultDTO
{
	//인증에 성공한 계정 정보
	private final AccountDTO account;
	
	//인증 실패시 사용할 오류 코드
	private final String errorCode;
	
	/* ============================================================ */
	/* [1] 생성자														*/
	/* ============================================================ */	
	//객체 생성시 계정 정보와 오류 코드를 지정
	public LoginResultDTO(AccountDTO account, String errorCode)
	{
		this.account = account;
		this.errorCode = errorCode;
	}

	/* ============================================================ */
	/* [2] Getter													*/
	/* ============================================================ */
	public AccountDTO getAccount() {return account;}
	public String getErrorCode()   {return errorCode;}
	
}
