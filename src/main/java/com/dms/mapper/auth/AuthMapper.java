package com.dms.mapper.auth;

import org.apache.ibatis.annotations.Mapper;

import com.dms.dto.auth.AccountDTO;
import com.dms.dto.auth.LoginRequestDTO;

@Mapper
public interface AuthMapper
{
	/*
	 * 지점ID와 로그인 대상 계정 조회
	 * 조회 결과(O) : AccountDTO 반환
	 * 조회 결과(X) : null 반환
	 */
	AccountDTO selectAccount(LoginRequestDTO rqDto);
}
