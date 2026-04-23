# Production Readiness Checklist

## Pre-Deployment

### Infrastructure
- [ ] Supabase project created and configured
- [ ] PostgreSQL database with all tables created
- [ ] Row Level Security (RLS) policies enabled on all tables
- [ ] Database backups enabled (minimum daily)
- [ ] Connection pooling configured if needed
- [ ] Read replicas set up if high traffic expected

### Payment System
- [ ] Stripe account set up (production mode)
- [ ] All pricing plans created in Stripe
- [ ] Webhook endpoint configured and verified
- [ ] Signing secret configured in environment
- [ ] Test payment flow completed successfully
- [ ] Tax calculation configured if required
- [ ] Subscription management tested

### AI/LLM Integration
- [ ] OpenAI API key obtained and tested
- [ ] Anthropic API key obtained and tested (optional)
- [ ] API quotas set appropriately
- [ ] Rate limiting configured
- [ ] Fallback models configured
- [ ] Error handling for API failures tested

### Authentication & Security
- [ ] JWT_SECRET is 32+ random characters
- [ ] Password hashing using bcrypt (12+ rounds)
- [ ] HTTPS/TLS certificate obtained
- [ ] Secure cookie flags configured
- [ ] CORS properly configured
- [ ] Rate limiting on auth endpoints
- [ ] Login attempt throttling implemented
- [ ] Password reset mechanism tested

### Code Quality
- [ ] All TypeScript types strict
- [ ] No console.log statements in production code
- [ ] Error handling comprehensive
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention confirmed
- [ ] XSS protection enabled
- [ ] CSRF tokens implemented
- [ ] All security headers set

### Testing
- [ ] Unit tests passing (if added)
- [ ] Integration tests passing
- [ ] API endpoints tested
- [ ] Payment flow tested end-to-end
- [ ] Error scenarios tested
- [ ] Load testing completed
- [ ] Security audit completed

## Environment Variables

### Required in Production
```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
OPENAI_API_KEY
JWT_SECRET
NEXT_PUBLIC_APP_URL
```

### Recommended
```
ANTHROPIC_API_KEY (optional fallback)
SENTRY_DSN (for error tracking)
LOG_LEVEL (debug/info/warn/error)
```

**Action**: Verify all variables are set and not using development/test values

## Database

- [ ] Production database size estimated
- [ ] Indexes created on frequently queried columns
- [ ] Query performance tested (queries < 100ms)
- [ ] Connections pooling configured
- [ ] Regular backups scheduled
- [ ] Backup recovery tested
- [ ] Maintenance window scheduled
- [ ] Monitor disk space usage
- [ ] Monitor connection count
- [ ] RLS policies verified on all tables

## Deployment

### Vercel
- [ ] GitHub repository connected
- [ ] Build command configured
- [ ] Environment variables added
- [ ] Custom domain configured
- [ ] SSL certificate auto-renewed
- [ ] Preview deployments enabled
- [ ] Deployment preview URL working
- [ ] Production URL accessible
- [ ] Analytics enabled

### Docker/AWS
- [ ] Docker image builds successfully
- [ ] Docker image tested locally
- [ ] Container registry configured (if using)
- [ ] Auto-scaling configured
- [ ] Load balancer configured
- [ ] CloudFront/CDN set up
- [ ] RDS/database accessible
- [ ] Secrets manager configured

## Performance

- [ ] Lighthouse score > 90 on all metrics
- [ ] Core Web Vitals all green
- [ ] Page load time < 3 seconds
- [ ] API response time < 200ms (p95)
- [ ] Database query time < 100ms (p95)
- [ ] Images optimized and compressed
- [ ] CSS/JS minified and gzipped
- [ ] Caching headers configured correctly
- [ ] CDN configured for static assets
- [ ] Bundle size analyzed and optimized

## Monitoring & Logging

- [ ] Error tracking (Sentry or similar) configured
- [ ] Performance monitoring (Vercel Analytics) enabled
- [ ] Uptime monitoring configured
- [ ] Log aggregation (CloudWatch, DataDog, etc.) set up
- [ ] Alerts configured for critical errors
- [ ] Database query monitoring enabled
- [ ] API rate limiting monitored
- [ ] Error rate alerting at 1% threshold
- [ ] Response time alerting at 500ms threshold
- [ ] Disk space alerting at 80% threshold

## Security

### SSL/TLS
- [ ] SSL certificate valid and not self-signed
- [ ] Certificate auto-renewal configured
- [ ] All traffic redirected to HTTPS
- [ ] HSTS header set (Strict-Transport-Security)
- [ ] TLS 1.2+ enforced

### Headers
- [ ] X-Content-Type-Options: nosniff
- [ ] X-Frame-Options: DENY
- [ ] X-XSS-Protection: 1; mode=block
- [ ] Referrer-Policy: strict-origin-when-cross-origin
- [ ] Content-Security-Policy configured
- [ ] Permissions-Policy configured

### API Security
- [ ] Rate limiting: 100 req/min for authenticated, 5 req/min for auth endpoints
- [ ] JWT validation on all protected routes
- [ ] API key hashing in database
- [ ] Webhook signature verification working
- [ ] CORS whitelist properly configured
- [ ] Input sanitization on all endpoints

### Database Security
- [ ] RLS policies enforced on all tables
- [ ] Service role key never exposed to client
- [ ] Database user has minimal required permissions
- [ ] SQL injection prevention verified
- [ ] Sensitive data encrypted if needed
- [ ] Audit logs enabled

### Third-Party Services
- [ ] Stripe API key never logged
- [ ] AI API keys never exposed in client code
- [ ] Webhook secrets never committed to repo
- [ ] Secrets rotation policy established
- [ ] Vendor security certifications verified

## Scalability

- [ ] Connection pooling configured
- [ ] Read replicas for database (if needed)
- [ ] Caching layer implemented (Redis/Memcached)
- [ ] Database query optimization completed
- [ ] N+1 query problems identified and fixed
- [ ] Static asset serving optimized
- [ ] Auto-scaling configured for traffic spikes
- [ ] Load testing at 5x expected peak traffic passed

## Data Privacy

- [ ] Privacy policy created and linked
- [ ] Terms of service created and linked
- [ ] GDPR compliance verified
- [ ] User data deletion mechanism implemented
- [ ] Data export mechanism implemented
- [ ] Cookie consent banner implemented
- [ ] Analytics tracking compliant

## Backups & Disaster Recovery

- [ ] Backup schedule: at least daily
- [ ] Backup location: separate from primary
- [ ] Restore procedure documented and tested
- [ ] RTO (Recovery Time Objective): < 1 hour
- [ ] RPO (Recovery Point Objective): < 1 hour
- [ ] Disaster recovery plan documented
- [ ] Failover tested

## Documentation

- [ ] API documentation complete and up-to-date
- [ ] Deployment instructions documented
- [ ] Runbooks for common issues created
- [ ] Incident response plan documented
- [ ] Architectural diagrams created
- [ ] Database schema documented
- [ ] Environment variable documentation
- [ ] Known issues and limitations documented

## Go-Live Checklist (Last 24 Hours)

- [ ] Final code review completed
- [ ] All critical bugs fixed
- [ ] Performance baselines established
- [ ] Monitoring alerts configured
- [ ] On-call rotation established
- [ ] Incident communication plan ready
- [ ] Rollback plan prepared
- [ ] Stakeholders notified of launch time
- [ ] Team trained on new systems
- [ ] Customer support informed

## Post-Launch (First Week)

- [ ] Monitor error rates (should be near zero)
- [ ] Monitor performance metrics
- [ ] Check for database issues
- [ ] Verify payment processing working
- [ ] Check API rate limiting effectiveness
- [ ] Monitor user feedback
- [ ] Review and optimize database queries
- [ ] Tune auto-scaling policies
- [ ] Create incident postmortem if needed

## Ongoing (Monthly)

- [ ] Security patches applied
- [ ] Dependencies updated
- [ ] Database maintenance performed
- [ ] Backup integrity verified
- [ ] Performance metrics reviewed
- [ ] Cost optimization reviewed
- [ ] User feedback reviewed
- [ ] Capacity planning updated
- [ ] Documentation updated
- [ ] Security audit performed (quarterly)

---

## Sign-Off

- [ ] Development Lead: _________________ Date: _______
- [ ] Security Lead: _________________ Date: _______
- [ ] DevOps Lead: _________________ Date: _______
- [ ] Product Lead: _________________ Date: _______

---

For questions or concerns, refer to the deployment documentation or contact the DevOps team.
