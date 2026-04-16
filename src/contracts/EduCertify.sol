// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract EduCertify {

    // Diplom / Sertifikat tuzilmasi
    struct Certificate {
        string studentName;
        string courseName;
        string institution;
        uint256 issueDate;
        string certType; // "Diploma" | "Certificate" | "Course"
        bool isRevoked;
        address issuedBy;
    }

    // Barcha sertifikatlar: certId => Certificate
    mapping(bytes32 => Certificate) public certificates;

    // Talabaning o'z sertifikatlari ro'yxati
    mapping(address => bytes32[]) private studentCerts;

    // Talaba qaysi tashkilotlarga ruxsat bergan
    mapping(address => mapping(address => bool)) public accessPermissions;

    // Events
    event CertificateIssued(bytes32 indexed certId, address indexed student, string courseName);
    event CertificateRevoked(bytes32 indexed certId);
    event AccessGranted(address indexed student, address indexed viewer);
    event AccessRevoked(address indexed student, address indexed viewer);
    event CertificateVerified(bytes32 indexed certId, address indexed verifier, uint256 timestamp);

    // ==========================================
    // 1. Diplom/Sertifikat Berish (Universitet tomonidan)
    // ==========================================
    function issueCertificate(
        address student,
        string memory studentName,
        string memory courseName,
        string memory institution,
        string memory certType
    ) public returns (bytes32) {
        bytes32 certId = keccak256(abi.encodePacked(student, courseName, block.timestamp, msg.sender));
        
        certificates[certId] = Certificate({
            studentName: studentName,
            courseName: courseName,
            institution: institution,
            issueDate: block.timestamp,
            certType: certType,
            isRevoked: false,
            issuedBy: msg.sender
        });

        studentCerts[student].push(certId);
        emit CertificateIssued(certId, student, courseName);
        return certId;
    }

    // ==========================================
    // 2. Diplom haqiqiyligini tekshirish
    // ==========================================
    function verifyCertificate(bytes32 certId) public returns (bool) {
        Certificate memory cert = certificates[certId];
        emit CertificateVerified(certId, msg.sender, block.timestamp);
        return (cert.issueDate > 0 && !cert.isRevoked);
    }

    // Gas tejaydigan view versiyasi
    function getCertificate(bytes32 certId) public view returns (Certificate memory) {
        return certificates[certId];
    }

    // ==========================================
    // 3. Talabaning barcha sertifikatlari (o'ziga yoki ruxsat berilganlarga)
    // ==========================================
    function getMyCertificates() public view returns (bytes32[] memory) {
        return studentCerts[msg.sender];
    }

    function getStudentCertificates(address student) public view returns (bytes32[] memory) {
        require(
            student == msg.sender || accessPermissions[student][msg.sender],
            "Ruxsat yo'q!"
        );
        return studentCerts[student];
    }

    // ==========================================
    // 4. Ruxsat boshqaruvi (Talaba o'zi belgilaydi)
    // ==========================================
    function grantAccess(address viewer) public {
        accessPermissions[msg.sender][viewer] = true;
        emit AccessGranted(msg.sender, viewer);
    }

    function revokeAccess(address viewer) public {
        accessPermissions[msg.sender][viewer] = false;
        emit AccessRevoked(msg.sender, viewer);
    }

    // ==========================================
    // 5. Sertifikatni bekor qilish (Faqat bergan muassasa)
    // ==========================================
    function revokeCertificate(bytes32 certId) public {
        require(certificates[certId].issuedBy == msg.sender, "Faqat beruvchi bekor qila oladi!");
        certificates[certId].isRevoked = true;
        emit CertificateRevoked(certId);
    }
}
