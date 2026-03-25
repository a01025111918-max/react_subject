package kr.co.iei.subject.medel.dao;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import kr.co.iei.subject.medel.vo.Subject;

@Mapper
public interface SubjectDao {

	List<Subject> selectSunjects(String keyword, int order);
	
	
	
	
}
