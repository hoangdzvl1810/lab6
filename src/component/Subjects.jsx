import React, { useState, useEffect } from "react";
import {
  Row,
  Col,
  Card,
  Form,
  Container,
  Badge,
  Button,
  Table,
} from "react-bootstrap";
import { useSearchParams, Link } from "react-router-dom";
import { getAccounts, getSubjects } from "../config/api";

function Subjects() {
  const [subjects, setSubject] = useState([]);
  const [search, setSearch] = useState("");

  // Lấy dữ liệu user từ localStorage
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const loadData = async () => {
    const res1 = await getSubjects();
    setSubject(res1.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
  };

  const filtered0 = subjects.filter((s) => {
    const s1 = s.name.toLowerCase().includes(search.toLowerCase());
    return s1;
  });

  return (
    <div>
      <h6>Hello {user.email || ""}  ({user.role || ""})</h6>
      <Row>
        <Col>
          <h3>Danh sách các môn học</h3>
        </Col>
        <Col style={{ marginLeft: "800px" }}>
          <Button as={Link} to={`/login`} onClick={handleLogout}>
            Logout
          </Button>
        </Col>
      </Row>
      <Row>
        <input
          style={{ width: "300px" }}
          type="text"
          placeholder="Tìm kiếm môn học ..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Row>
      <Table>
        <thead>
          <tr>
            <th>Mã môn</th>
            <th>Tên môn học</th>
            <th>Số lượng câu hỏi</th>
            <th>Tools</th>
          </tr>
        </thead>
        <tbody>
          {filtered0.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.questionsCount}</td>
              <td>
                <Row>
                  <Col style={{ width: "170px" }}>
                    <Button as={Link} to={`/question/${s.id}`}>
                      Truy cập bộ câu hỏi
                    </Button>
                  </Col>
                  <Col style={{ marginLeft: "-70px" }}>
                    <Button>Thông tin</Button>
                  </Col>
                </Row>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default Subjects;