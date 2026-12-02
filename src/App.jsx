import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from './features/users/usersSlice';
import './App.css';

const USERS_PER_PAGE = 6;

function getInitials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export default function App() {
  const dispatch = useDispatch();
  const { items: users, status, error } = useSelector((state) => state.users);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return users;

    return users.filter((user) =>
      [user.name, user.email, user.company.name, user.address.city]
        .join(' ')
        .toLowerCase()
        .includes(query),
    );
  }, [search, users]);

  const pageCount = Math.ceil(filteredUsers.length / USERS_PER_PAGE);
  const visibleUsers = filteredUsers.slice(
    (page - 1) * USERS_PER_PAGE,
    page * USERS_PER_PAGE,
  );
  const firstResult = filteredUsers.length ? (page - 1) * USERS_PER_PAGE + 1 : 0;
  const lastResult = Math.min(page * USERS_PER_PAGE, filteredUsers.length);

  function updateSearch(event) {
    setSearch(event.target.value);
    setPage(1);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="People directory home">
          <span className="brand-mark" aria-hidden="true">P</span>
          <span>people<span className="brand-light">.directory</span></span>
        </a>
        <span className="topbar-label">TEAM WORKSPACE</span>
      </header>

      <section className="page-content">
        <div className="intro">
          <p className="eyebrow">YOUR PEOPLE, AT A GLANCE</p>
          <h1>Team directory</h1>
          <p className="intro-copy">
            Get to know the people you work with. Search by name, email, company, or location.
          </p>
        </div>

        <section className="directory-panel" aria-label="Team members">
          <div className="directory-toolbar">
            <div className="directory-heading">
              <h2>All members</h2>
              <span className="member-count">
                {status === 'succeeded' ? users.length : '—'} people
              </span>
            </div>
            <label className="search-box">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.2 4.2" />
              </svg>
              <input
                type="search"
                placeholder="Search people..."
                value={search}
                onChange={updateSearch}
                aria-label="Search people"
              />
              <kbd>/</kbd>
            </label>
          </div>

          {status === 'loading' && (
            <div className="state-message" role="status">
              <span className="spinner" />
              <p>Loading your team...</p>
            </div>
          )}

          {status === 'failed' && (
            <div className="state-message error-state" role="alert">
              <span className="state-icon" aria-hidden="true">!</span>
              <p>{error}</p>
              <button className="retry-button" onClick={() => dispatch(fetchUsers())}>
                Try again
              </button>
            </div>
          )}

          {status === 'succeeded' && filteredUsers.length === 0 && (
            <div className="state-message">
              <span className="empty-icon" aria-hidden="true">⌕</span>
              <p>{users.length ? 'No people match your search.' : 'No team members found.'}</p>
            </div>
          )}

          {status === 'succeeded' && filteredUsers.length > 0 && (
            <>
              <div className="member-grid">
                {visibleUsers.map((user, index) => (
                  <article className="member-card" key={user.id}>
                    <div className={`avatar avatar-${(index % 6) + 1}`}>
                      {getInitials(user.name)}
                    </div>
                    <div className="member-info">
                      <h3>{user.name}</h3>
                      <p className="member-role">{user.company.name}</p>
                    </div>
                    <a className="email-link" href={`mailto:${user.email}`} aria-label={`Email ${user.name}`}>
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m4 7 8 6 8-6" />
                      </svg>
                    </a>
                    <div className="member-details">
                      <a href={`mailto:${user.email}`}>{user.email}</a>
                      <span>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                          <circle cx="12" cy="10" r="2.5" />
                        </svg>
                        {user.address.city}
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              <footer className="pagination">
                <span className="result-count">
                  Showing <strong>{firstResult}–{lastResult}</strong> of{' '}
                  <strong>{filteredUsers.length}</strong> people
                </span>
                <nav className="page-controls" aria-label="Pagination">
                  <button
                    className="page-button"
                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                    disabled={page === 1}
                    aria-label="Previous page"
                  >
                    ←
                  </button>
                  {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
                    <button
                      className={`page-button${pageNumber === page ? ' active' : ''}`}
                      key={pageNumber}
                      onClick={() => setPage(pageNumber)}
                      aria-current={pageNumber === page ? 'page' : undefined}
                    >
                      {pageNumber}
                    </button>
                  ))}
                  <button
                    className="page-button"
                    onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
                    disabled={page === pageCount}
                    aria-label="Next page"
                  >
                    →
                  </button>
                </nav>
              </footer>
            </>
          )}
        </section>

        <p className="footer-note">
          Powered by <strong>Redux Toolkit</strong>
          <span aria-hidden="true"> · </span>
          Data from JSONPlaceholder
        </p>
      </section>
    </main>
  );
}
