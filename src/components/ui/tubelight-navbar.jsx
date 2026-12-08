import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

export function NavBar({ items = [], className = '' }) {
  return (
    <div className={`tubelight-nav-wrap ${className}`.trim()}>
      <div className="tubelight-pill">
        {items.map((item) => {
          const Icon = item.icon;
          const target = item.url || item.to || '/';

          return (
            <NavLink
              key={item.name}
              to={target}
              end={target === '/'}
              aria-label={item.name}
              title={item.name}
              className={({ isActive }) =>
                `tubelight-item ${isActive ? 'is-active' : ''}`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="tubelight-label">{item.name}</span>
                  <span className="tubelight-icon" aria-hidden="true">
                    {Icon && <Icon size={18} strokeWidth={2.2} />}
                  </span>

                  {isActive && (
                    <motion.div
                      layoutId="lamp"
                      className="tubelight-lamp"
                      initial={false}
                      transition={{
                        type: 'spring',
                        stiffness: 320,
                        damping: 30
                      }}
                    >
                      <div className="tubelight-beam">
                        <div className="tubelight-glow glow-lg" />
                        <div className="tubelight-glow glow-md" />
                        <div className="tubelight-glow glow-sm" />
                      </div>
                    </motion.div>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}
