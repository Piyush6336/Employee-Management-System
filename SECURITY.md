# Security policy

Do not disclose vulnerabilities or employee data in public issues. Use GitHub's private vulnerability reporting feature, if enabled, to contact the repository maintainers with reproduction steps and impact. Maintainers should acknowledge and investigate reports as capacity permits. No response-time guarantee is currently established.

Deploy behind HTTPS, use a strong JWT secret and administrator password, restrict database access and backups, and keep dependencies updated. The application has a single administrator privilege level; anyone who can log in can manage all employees and view salaries. It is not a multi-tenant system.

The current frontend dependency tree has open npm advisories for React Router 6. Review the advisory and upgrade path before production use. This project has not completed an independent security audit.
