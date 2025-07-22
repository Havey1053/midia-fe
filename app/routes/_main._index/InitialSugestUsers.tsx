import UserListItem from '~/components/suggestion/UserListItem'
import useSuggestUsers from '~/hooks/useSuggestion'

const InitialSuggestUsers = () => {
  const { edges, loading, loadMore } = useSuggestUsers({ first: 10 })

  if (loading) return <div>Loading...</div>

  return (
    <div className="max-w-xl mx-auto">
      <h3 className="text-lg font-semibold mb-4">Suggested for you</h3>
      <section className="flex flex-col gap-4">
        {edges.map((edge) => (
          <UserListItem
            key={edge.node.id}
            id={edge.node.id}
            username={edge.node.username}
            avatar={edge.node.profile?.avatarUrl}
            subtitle={edge.node.profile?.fullName || ''}
          />
        ))}
      </section>
    </div>
  )
}

export default InitialSuggestUsers
