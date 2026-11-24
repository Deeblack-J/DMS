package com.dms.service.auth.impl;

import org.mindrot.jbcrypt.BCrypt;
import org.springframework.stereotype.Service;

import com.dms.dto.auth.AccountDTO;
import com.dms.dto.auth.LoginRequestDTO;
import com.dms.dto.auth.LoginResultDTO;
import com.dms.mapper.auth.AuthMapper;
import com.dms.service.auth.AuthService;
/*
 * 인증 업무 처리 구현 클래스
 * 계정 조회, 비밀번호 비교, 접속 상태 확인 담당
 */
@Service
public class AuthServiceImpl implements AuthService
{
	/* ============================================================ */
	/* [1] Mapper 연결												*/
	/* ============================================================ */
	//계정 조회에 사용할 Mapper
	private final AuthMapper authMapper;
	
	//Spring이 AuthMapper 대리 객체를 생성자에 전달
	public AuthServiceImpl(AuthMapper authMapper)
	{
		this.authMapper = authMapper;
	}
	
	/* ============================================================ */
	/* [2] 로그인 검증													*/
	/* ============================================================ */
	@Override
	public LoginResultDTO login(LoginRequestDTO rqDto)
	{
		//[2-1] 계정 조회
		AccountDTO account = authMapper.selectAccount(rqDto);
		if(account == null)
		{
			return new LoginResultDTO(null, "credentials_Invalid");
		}
		
		//[2-2] 비밀번호 비교
		boolean pwMatches = BCrypt.checkpw(rqDto.getStaffPw(), account.getStaffPwHash());
		if(!pwMatches)
		{
			return new LoginResultDTO(null, "credentials_Invalid");
		}
		
		//[2-3] 직원 접속 활성 여부 확인
		if(!"Y".equals(account.getStaffActiveYn()))
		{
			return new LoginResultDTO(null, "access_Denied");
		}
		
		//[2-4] 재직상태 확인
		if(!"HIRE".equals(account.getStaffStatus())&& !"LEAVE".equals(account.getStaffStatus()))
		{
			return new LoginResultDTO(null, "access_Denied");
		}
		
		//[2-5] 소속 지점 접속 활성 여부 확인
		if(!"Y".equals(account.getBranchActiveYn()))
		{
			return new LoginResultDTO(null, "access_Denied");
		}
		
		//[2-6] 인증 성공
		return new LoginResultDTO(account, null);
	}
}
