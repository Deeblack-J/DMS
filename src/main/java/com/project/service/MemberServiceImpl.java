package com.project.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.project.mapper.auth.AuthDAO;


@Service
public class MemberServiceImpl implements MemberService
{
	@Autowired
	private AuthDAO memberDAO;
	
	@Autowired
	private BCryptPasswordEncoder passwordEncoder;
	
	
}
