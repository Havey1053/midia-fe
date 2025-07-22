import useInfiniteScroll from 'react-infinite-scroll-hook'
import UserListItem from '~/components/suggestion/UserListItem'
import Loading from '~/components/ui/Loading'
import useSuggestUsers from '~/hooks/useSuggestion'

const InitialSuggestUsers = () => {
  const { edges, loading, error, loadMore, pageInfo } = useSuggestUsers({
    first: 10
  })

  const users = edges.map((edge) => edge.node)
  const hasNextPage = pageInfo?.hasNextPage

  const [infiniteRef, { rootRef }] = useInfiniteScroll({
    loading,
    hasNextPage,
    onLoadMore: loadMore,
    disabled: Boolean(error)
  })

  if (loading) {
    return (
      <div>
        <Loading />
      </div>
    )
  }

  if (error) {
    return null
  }

  return (
    <>
      <h3 className="text-xl font-semibold mb-6">Suggested for you</h3>
      <section className="flex flex-col gap-4" ref={rootRef}>
        {users.map((user) => (
          <UserListItem
            key={user.id}
            id={user.id}
            username={user.username}
            avatar={user.profile?.avatarUrl}
            subtitle={user.profile?.fullName || ''}
          />
        ))}
      </section>

      {hasNextPage && (
        <div ref={infiniteRef}>
          <Loading />
        </div>
      )}
    </>
  )
}

export default InitialSuggestUsers
