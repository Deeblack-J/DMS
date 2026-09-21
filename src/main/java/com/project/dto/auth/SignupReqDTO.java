package com.project.dto.auth;

public class SignupReqDTO
{
	private String memberId;
	private String memberPw;
	private String recheckPw;
	private String emailId;
	private String emailDomain;
	private String memberName;
	private String memberMobile;
	private String memberDept;
	
	public String getMemberId()		{return memberId;}
	public String getMemberPw()		{return memberPw;}
	public String getRecheckPw()	{return recheckPw;}
	public String getEmailId()		{return emailId;}
	public String getEmailDomain()	{return emailDomain;}
	public String getMemberName()	{return memberName;}
	public String getMemberMobile() {return memberMobile;}
	public String getMemberDept()	{return memberDept;}
	
	public void setMemberId(String memberId)			{this.memberId = memberId;}
	public void setMemberPw(String memberPw)			{this.memberPw = memberPw;}
	public void setRecheckPw(String recheckPw)			{this.recheckPw = recheckPw;}
	public void setEmailId(String emailId)				{this.emailId = emailId;}
	public void setEmailDomain(String emailDomain)		{this.emailDomain = emailDomain;}
	public void setMemberName(String memberName)		{this.memberName = memberName;}
	public void setMemberMobile(String memberMobile) 	{this.memberMobile = memberMobile;}
	public void setMemberDept(String memberDept)		{this.memberDept = memberDept;}
}
